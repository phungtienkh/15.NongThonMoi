define(['angularAMD', 'ui-route', 'ui-validate', 'ui-bootstrap', 'kendo', 'ui-bootstrap-tpls', 'moment', 'ng-file-upload-all', 'ng-file-upload-shim', 'ng-file-upload', 'angular-file-upload', 'ckeditor'], function (angularAMD) {
    "use strict";
    var HRMWebApp = angular.module('HRMWebApp', ['ui.router', 'ui.validate', 'ui.bootstrap', 'kendo.directives', 'ngFileUpload', 'angularFileUpload']);
    HRMWebApp.factory('principal', ['$q', '$http', '$timeout', '$rootScope',
        function ($q, $http, $timeout, $rootScope) {
            var _identity = undefined,
                _authenticated = false;

            return {
                isIdentityResolved: function () {
                    return angular.isDefined(_identity);
                },
                isAuthenticated: function () {
                    return _authenticated;
                },
                isInRole: function (role) {
                    if (!_authenticated || !_identity.roles) return false;

                    return _identity.roles.indexOf(role) != -1;
                },
                isInAnyRole: function (roles) {
                    if (!_authenticated || !_identity.roles) return false;

                    for (var i = 0; i < roles.length; i++) {
                        if (this.isInRole(roles[i])) return true;
                    }
                    return false;
                },
                authenticate: function (identity) {
                    _identity = identity;
                    _authenticated = identity != null;

                    // for this demo, we'll store the identity in localStorage. For you, it could be a cookie, sessionStorage, whatever
                    if (identity) localStorage.setItem("demo.identity", angular.toJson(identity));
                    else localStorage.removeItem("demo.identity");
                },
                identity: function (force) {
                    var deferred = $q.defer();

                    if (force === true) _identity = undefined;

                    // check and see if we have retrieved the identity data from the server. if we have, reuse it by immediately resolving
                    if (angular.isDefined(_identity)) {
                        deferred.resolve(_identity);

                        return deferred.promise;
                    }
                    var session = null;
                    $.ajax({
                        type: 'POST',
                        url: '/Authentication/GetUserSessionInfo',
                        contentType: "application/json; charset=utf-8",
                        dataType: "json",
                        async: false,
                        success: function (result) {
                            session = result;
                            $rootScope.session = session;
                            $rootScope.MANAGER = MANAGER;
                            _authenticated = true;
                        }
                    });
                    var source;
                    var pathname = window.location.href;

                    return deferred.promise;
                }
            };
        }
    ])
    HRMWebApp.factory('authorization', ['$rootScope', '$state', 'principal',
        function ($rootScope, $state, principal) {
            return {
                authorize: function () {
                    return principal.identity()
                        .then(function () {
                            var isAuthenticated = principal.isAuthenticated();
                            if ($rootScope.toState.data == null) {
                                //if (isAuthenticated) {
                                //    window.location = "/";
                                //}
                                //else {
                                //    // user is not authenticated. stow the state they wanted before you
                                //    // send them to the signin state, so you can return them when you're done
                                //    $rootScope.returnToState = $rootScope.toState;
                                //    $rootScope.returnToStateParams = $rootScope.toStateParams;

                                //    // now, send them to the signin state so they can log in
                                //    window.location = "/login.html";
                                //}
                            }
                            else {
                                $rootScope.isSupervisor = $rootScope.isSupervisor ? $rootScope.isSupervisor : 0;
                                if (!$rootScope.isSupervisor == 1 && $rootScope.toState.data.roles && $rootScope.toState.data.roles.length > 0 && !principal.isInAnyRole($rootScope.toState.data.roles)) {
                                    if (isAuthenticated) {
                                        window.location = "/";
                                    }// user is signed in but not authorized for desired state
                                    else {
                                        // user is not authenticated. stow the state they wanted before you
                                        // send them to the signin state, so you can return them when you're done
                                        $rootScope.returnToState = $rootScope.toState;
                                        $rootScope.returnToStateParams = $rootScope.toStateParams;

                                        // now, send them to the signin state so they can log in
                                        window.location = "/login.html";
                                    }
                                }
                            }
                        });
                }
            };
        }
    ]);
    HRMWebApp.config(['$stateProvider', '$urlRouterProvider', '$locationProvider', function ($stateProvider, $urlRouterProvider, $locationProvider) {

        //var baseSiteUrlPath = "/";

        //var baseTemplateUrl = baseSiteUrlPath + "app/templates/";

        //$urlRouterProvider.otherwise({
        //    redirectTo: function () {

        //        if (window.location.pathname == baseSiteUrlPath || window.location.pathname == baseSiteUrlPath + "angular") {
        //            window.location = baseSiteUrlPath + "angular/index";
        //        } else {
        //            window.location = baseSiteUrl + "angular/page-not-found";
        //        }
        //    },
        //});
        $locationProvider.html5Mode(true);
        $stateProvider.state('site', {
            'abstract': true,

        })
            .state('root', {
                url: '',
                abstract: true,
                views: {
                    'header': angularAMD.route({
                        templateUrl: '/app/components/Layout/Header.html',
                        controller: 'HeaderController',
                        controllerUrl: 'app/components/Layout/LayoutController'
                    })
                }
            })
            .state('root.default', {
                url: '/',
                views: {
                    'container@': { templateUrl: '/app/components/Layout/Default.html' }
                }
            })
            .state('root.menuRole', {
                url: '/p/menuRole',
                views: {
                    'container@': { templateUrl: '/app/components/QuanLyMenu/display.html' },
                    'menuRole@root.menuRole': angularAMD.route({
                        templateUrl: '/app/components/QuanLyMenu/manage.html',
                        controller: 'menuRoleController',
                        controllerUrl: 'app/components/QuanLyMenu/QuanLyMenuController'
                    }),
                    'webGroup@root.menuRole': angularAMD.route({
                        templateUrl: '/app/components/QuanLyMenu/manage_webGroup.html',
                        controller: 'webGroupController',
                        controllerUrl: 'app/components/QuanLyMenu/QuanLyMenuController'
                    })
                }
            })
            .state('root.users', angularAMD.route({
                data: {
                    roles: ['p/users']
                },
                url: '/p/users',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/WebUser/WebUser.html',
                        controller: 'WebUserController',
                        controllerUrl: 'app/components/WebUser/WebUserController'
                    })
                }
            }))
            .state('root.tieuchi', angularAMD.route({
                data: {
                    roles: ['p/tieuchi']
                },
                url: '/p/tieuchi',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/BoTieuChi/BoTieuChi.html',
                        controller: 'BoTieuChiController',
                        controllerUrl: 'app/components/BoTieuChi/BoTieuChiController'
                    })
                }
            }))
            .state('root.kydanhgia', angularAMD.route({
                data: {
                    roles: ['p/kydanhgia']
                },
                url: '/p/kydanhgia',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/KyDanhGia/KyDanhGia.html',
                        controller: 'KyDanhGiaController',
                        controllerUrl: 'app/components/KyDanhGia/KyDanhGiaController'
                    })
                }
            }))
            .state('root.quanlydanhgia', angularAMD.route({
                data: {
                    roles: ['p/quanlydanhgia']
                },
                url: '/p/quanlydanhgia',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/QuanLyDanhGia/QuanLyDanhGia.html',
                        controller: 'QuanLyDanhGiaController',
                        controllerUrl: 'app/components/QuanLyDanhGia/QuanLyDanhGiaController'
                    })
                }
            }))
            .state('root.danhgia', angularAMD.route({
                data: {
                    roles: ['p/danhgia']
                },
                url: '/p/danhgia/:kyDanhGiaId/:BoTieuChiId/:userId',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/DanhGia/DanhGia.html',
                        controller: 'DanhGiaController',
                        controllerUrl: 'app/components/DanhGia/DanhGiaController'
                    })
                }
            }))
            .state('root.thongke', angularAMD.route({
                data: {
                    roles: ['p/thongke']
                },
                url: '/p/thongke',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/ThongKe/KyDanhGia.html',
                        controller: 'ThongKeKyDanhGiaController',
                        controllerUrl: 'app/components/ThongKe/ThongKeKyDanhGiaController'
                    })
                }
            }))
            .state('root.thongke1', angularAMD.route({
                data: {
                    roles: ['p/thongke']
                },
                url: '/p/thongke/:kyDanhGiaId/:BoTieuChiId',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/ThongKe/ThongKe.html',
                        controller: 'ThongKeController',
                        controllerUrl: 'app/components/ThongKe/ThongKeController'
                    })
                }
            }))
            .state('root.cancuphaply', angularAMD.route({
                data: {
                    roles: ['p/cancuphaply']
                },
                url: '/p/cancuphaply',
                views: {
                    'container@': angularAMD.route({
                        templateUrl: '/app/components/CanCuPhapLy/CanCuPhapLy.html',
                        controller: 'CanCuPhapLyController',
                        controllerUrl: 'app/components/CanCuPhapLy/CanCuPhapLyController'
                    })
                }
            }))

    }]);

    HRMWebApp.run(['$rootScope', '$state', '$stateParams', '$rootElement', 'authorization', 'principal',
        function ($rootScope, $state, $stateParams, $rootElement, authorization, principal) {
            $rootScope.$on('$stateChangeStart', function (event, toState, toStateParams) {
                $rootScope.toState = toState;
                $rootScope.toStateParams = toStateParams;

                if (!principal.isIdentityResolved())
                    authorization.authorize();

                //$rootElement.on('click', function (e) { e.stopPropagation(); });
            });
        }]);
    HRMWebApp.directive('ngAutoExpand', function () {
        return {
            restrict: 'A',
            link: function ($scope, elem, attrs) {
                elem.bind('keyup', function ($event) {
                    var element = $event.target;
                    $(element).height(0);
                    var height = $(element)[0].scrollHeight;

                    //8 is for the padding
                    if (height < 20) {
                        height = 28;
                    }
                    $(element).height(height - 8);
                });

                //Expand the textarea as soon as it is added to the DOM
                setTimeout(function () {
                    var element = elem;

                    $(element).height(0);
                    var height = $(element)[0].scrollHeight;

                    //8 is for the padding
                    if (height < 20) {
                        height = 28;
                    }
                    $(element).height(height - 8);
                }, 0)
            }
        }
    });
    HRMWebApp.directive('datetimepicker', function () {
        return {
            require: '?ngModel',
            restrict: 'A',
            link: function (scope, element, attrs, ngModel) {

                if (!ngModel) return; // do nothing if no ng-model

                ngModel.$render = function () {
                    element.find('input').val(ngModel.$viewValue || '');
                }

                element.datetimepicker({
                    language: 'it'
                });

                element.on('dp.change', function () {
                    scope.$apply(read);
                });

                read();

                function read() {
                    var value = element.find('input').val();
                    ngModel.$setViewValue(value);
                }
            }
        }
    });
    //kendo.culture("vi-VN");
    return angularAMD.bootstrap(HRMWebApp);
});