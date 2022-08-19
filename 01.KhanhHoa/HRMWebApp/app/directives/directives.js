define(['app/app'], function (app) {
    "use strict";

    app.filter("trust", ['$sce', function ($sce) {
        return function (htmlCode) {
            return $sce.trustAsHtml(htmlCode);
        }
    }]);

    app.filter("trustResource", ['$sce', function ($sce) {
        return function (url) {
            return $sce.trustAsResourceUrl(url);
        }
    }]);

    app.filter('scrurl', function ($sce) {
        return function (text) {
            text = text.replace("watch?v=", "embed/");
            return $sce.trustAsResourceUrl(text);
        };
    });

    app.directive('onKeyEnter', ['$parse', function ($parse) {
        return {
            restrict: 'A',
            link: function (scope, element, attrs) {
                element.bind('keydown keypress', function (event) {
                    if (event.which === 13) {
                        var attrValue = $parse(attrs.onKeyEnter);
                        (typeof attrValue === 'function') ? attrValue(scope) : angular.noop();
                        event.preventDefault();
                    }
                });
                scope.$on('$destroy', function () {
                    element.unbind('keydown keypress');
                })
            }
        };
    }]);

    app.directive('formatDate', [function () {
        return {
            restrict: 'E',
            template: '{{getDate()}}',
            scope: {
                myValue: '='
            },
            link: function (scope, element, attrs) {
                scope.getDate = function () {
                    if (scope.myValue == null)
                        return '';
                    else {
                        var date = new Date(scope.myValue);
                        var day = ("0" + date.getDate()).slice(-2);
                        var month = ("0" + (date.getMonth() + 1)).slice(-2);
                        var year = date.getFullYear();
                        return day + "/" + month + "/" + year;
                    }
                }

            }
        };
    }]);

    app.directive('formatDateTime', [function () {
        return {
            restrict: 'E',
            template: '{{getDateTime()}}',
            scope: {
                myValue: '='
            },
            link: function (scope, element, attrs) {
                scope.getDateTime = function () {
                    if (scope.myValue == null)
                        return '';
                    else {
                        var date = new Date(scope.myValue);
                        var hour = date.getHours();
                        var minute = ("0" + date.getMinutes()).slice(-2);
                        var day = ("0" + date.getDate()).slice(-2);
                        var month = ("0" + (date.getMonth() + 1)).slice(-2);
                        var year = date.getFullYear();
                        return hour + ":" + minute + ", " + day + "/" + month + "/" + year;
                    }
                }

            }
        };
    }]);
    
    app.directive('loading', [function () {
      return {
          restrict: 'A',
          link: function ($scope, element, attrs) {
              //$scope.isLoading = function () {
              //    return attributes["loading"];
              //    //return $http.pendingRequests.length > 0;
              //};
              $scope.$watch("IsLoading", function (value) {
                  if (value) {
                      element.removeClass('ng-hide');
                  } else {
                      element.addClass('ng-hide');
                  }
              });
          }
      };
    }]).directive('myShowScoreRange', [function () {
        return {
            restrict: 'E',
            template: '<div>Loại: {{getRangeType()}}</div>',
            scope:{
                myValue: '=',
                myArray: '='
            },
            link: function (scope, element, attrs) {
                scope.myResult = "";
                scope.getRangeType=function()
                {
                    var result = "";
                    $.each(scope.myArray, function (idx, item) {
                        if (scope.myValue >= item.Record && scope.myValue < item.MaxRecord) {
                            result = item.Name;
                        }
                    })
                    return result;
                }
                
            }
        };
    }]).directive('ngModelOnblur', function() {
        return {
            restrict: 'A',
            require: 'ngModel',
            priority: 1,
            link: function(scope, elm, attr, ngModelCtrl) {
                if (attr.type === 'radio' || attr.type === 'checkbox') return;
            
                elm.unbind('input').unbind('keydown').unbind('change');
                elm.bind('blur', function() {
                    scope.$apply(function() {
                        ngModelCtrl.$setViewValue(elm.val());
                    });         
                });
            }
        };
    });

    app.directive('mergeRow', function () {
        return {
            restrict: 'A',
            link: function (scope, element, attr) {
                scope.$watch(attr.mergeRowList, function (value) {
                    calculateRows(value, attr.mergeRow.split(".")[0].trim(), attr.mergeRow.split(".")[1].trim());
                });

                function calculateRows(list, repeatScope, field) {
                    if (list.length > 0) {
                        var i = scope.$index;
                        var rows = 1;
                        if (getPrevRowspan(scope.$$prevSibling || scope.$parent.$$prevSibling, repeatScope, field) > scope.$index) {
                            element.remove();
                        } else {
                            for (var j = i + 1; j < list.length; j++) {
                                if (list[j][field] === list[i][field]) {
                                    rows++;
                                } else {
                                    break;
                                }
                            }
                            attr.$set('rowspan', rows)
                            list[i]['rowspan' + field] = scope.$index + rows;
                        }
                    }
                }

                function getPrevRowspan(item, repeatScope, field) {
                    if (item == null || !item[repeatScope]) {
                        return 0;
                    } else if (item[repeatScope] && item[repeatScope]['rowspan' + field]) {
                        return item[repeatScope]['rowspan' + field];
                    } else return getPrevRowspan(item.$$prevSibling, repeatScope, field);
                }
            }
        }
    });

    app.directive('ngBatchIf', function () {
        return {
            scope: {},
            restrict: 'AM',
            compile: function (elm, attrs) {
                // After flattening, Angular will still have the first element
                // bound to the old scope, so we create a temporary marker 
                // to store it
                elm.prepend('<div style="display: none"></div>');

                // Flatten (unwrap) the parent
                var children = elm.children();
                elm.replaceWith(children);

                // Add the ng-if to the children
                children.attr('ng-if', attrs.ngBatchIf);

                return {
                    post: function postLink(scope, elm) {
                        // Now remove the temporary marker
                        elm.remove();
                    }
                }
            }
        }
    });
    app.directive('datepicker', function () {
        return {
            restrict: 'A',
            require: 'ngModel',
            compile: function () {
                return {
                    pre: function (scope, element, attrs, ngModelCtrl) {
                        var format, dateObj;
                        format = (!attrs.dpFormat) ? 'd/m/yyyy' : attrs.dpFormat;
                        if (!attrs.initDate && !attrs.dpFormat) {
                            // If there is no initDate attribute than we will get todays date as the default
                            dateObj = new Date();
                            scope[attrs.ngModel] = dateObj.getDate() + '/' + (dateObj.getMonth() + 1) + '/' + dateObj.getFullYear();
                        } else if (!attrs.initDate) {
                            // Otherwise set as the init date
                            scope[attrs.ngModel] = attrs.initDate;
                        } else {
                            // I could put some complex logic that changes the order of the date string I
                            // create from the dateObj based on the format, but I'll leave that for now
                            // Or I could switch case and limit the types of formats...
                        }
                        // Initialize the date-picker
                        $(element).datepicker({
                            format: format,
                        }).on('changeDate', function (ev) {
                            // To me this looks cleaner than adding $apply(); after everything.
                            scope.$apply(function () {
                                ngModelCtrl.$setViewValue(ev.format(format));
                            });
                        });
                    }
                }
            }
        }
    });
});