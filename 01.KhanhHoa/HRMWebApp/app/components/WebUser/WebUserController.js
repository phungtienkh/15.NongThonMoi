define(['app/app', 'app/components/WebUser/WebUserService', 'app/components/DonVi/DonViService', 'app/components/QuanLyMenu/QuanLyMenuService', 'app/components/DonVi/DonViController'], function (app) {
    "use strict";

    app.controller('WebUserController', function ($scope, $modal, $rootScope, $state, $stateParams, WebUserService, DonViService) {
        $scope.refresh = function () {
            WebUserService.GetListUser().then(function (res) {
                $scope.list = res.data;
            })
        }
        $scope.refresh();
        $scope.New = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/WebUser/WebUser.Detail.html',
                controller: 'WebUserDetailController',
                resolve: {
                    userId: function () {
                        return null;
                    }
                }
            }).result.then(function (result) {
                $scope.refresh();
            });
        }
        $scope.Edit = function (id) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/WebUser/WebUser.Detail.html',
                controller: 'WebUserDetailController',
                resolve: {
                    userId: function () {
                        return id;
                    }
                }
            }).result.then(function (result) {
                $scope.refresh();
            });
        }
        $scope.Remove = function (item) {
            if (!confirm('Bạn chắc chắn muốn xóa tài khoản này?')) {
                return;
            }
            WebUserService.DeleteUser(item).then(function (res) {
                if (res.data == 1) {
                    $scope.refresh();
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            })
        }
        function getDonVi() {
            $scope.DonViData = new kendo.data.TreeListDataSource({
                transport: {
                    read: function (options) {
                        return DonViService.GetListDonVi().then(res => {
                            options.success(res.data);
                        })
                    }
                },
                schema: {
                    model: {
                        id: "Id",
                        fields: {
                            parentId: { field: "ParentId", nullable: true },
                            Id: { field: "Id", type: "string" }
                        },
                        expanded: true
                    }
                },
            });
        }
        getDonVi();
        $scope.DonViOptions = {
            sortable: true,
            pageable: true,
            selectable: true,
            columns: [{
                template: "<a ng-click='DonViDetails(dataItem)'  href='javascript:void(0)'>#:data.TenDonVi #</a>"
            }, {
                width: "140px",
                    template: `<a class='btn btn-label btn-success' ng-click='DonViDetails(dataItem)'>
                                    <i class="btn-label glyphicon glyphicon-pencil"></i>
                                    <span>Chỉnh Sửa</span >
                                </a>`
            }, {
                width: "100px",
                template: `<a class='btn btn-label btn-danger' ng-click='DeleteDonVi(dataItem)'>
                                    <i class="btn-label glyphicon glyphicon-remove"></i>
                                    <span>Xóa</span >
                                </a>`
            }]
        }
        $scope.NewDonVi = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/DonVi/DonVi.Details.html',
                controller: 'DonViDetailsController',
                resolve: {
                    DonVi: function () {
                        return null;
                    }
                }
            }).result.then(function (result) {
                getDonVi();
                $scope.refresh();
            });
        }
        $scope.DonViDetails = function (obj) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/DonVi/DonVi.Details.html',
                controller: 'DonViDetailsController',
                resolve: {
                    DonVi: function () {
                        return obj;
                    }
                }
            }).result.then(function (result) {
                getDonVi();
                $scope.refresh();
            });
        }
        $scope.DeleteDonVi = function (obj) {
            if (confirm("Bạn có chắc chắn xóa không?"))
                DonViService.Delete(obj).then(res => {
                    if (res == 1) {
                        Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                        getDonVi();
                    }
                })
        }
    });
    app.controller('WebUserDetailController', function ($scope, $modalInstance, $rootScope, $state, $stateParams, WebUserService, DonViService, QuanLyMenuService, userId) {
        if (userId == null) {
            $scope.isNew = true;
            $scope.user = {};
        } else {
            WebUserService.GetUserById(userId).then(function (res) {
                $scope.user = res.data;
            })
        }
        DonViService.GetListDonVi().then(function (res) {
            $scope.donViList = res.data;
        })
        QuanLyMenuService.getListWebGroup($scope.user).then(function (res) {
            $scope.webGroupList = res.data;
        })
        $scope.update = function () {
            WebUserService.PostUpdateUser($scope.user).then(function (res) {
                if (res.data == 2) {
                    Notify('Tên tài khoản đã bị trùng!', 'top-right', '3000', 'custom', 'fa-warning', true);
                } else if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $modalInstance.close();
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            })
        }
        $scope.insert = function () {
            WebUserService.PutInsertUser($scope.user).then(function (res) {
                if (res.data == 2) {
                    Notify('Tên tài khoản đã bị trùng!', 'top-right', '3000', 'custom', 'fa-warning', true);
                } else if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $modalInstance.close();
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            })
        }
    });
});