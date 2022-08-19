define(['app/app', 'app/components/QuanLyMenu/QuanLyMenuService'], function (app) {
    "use strict";

    app.controller('webGroupController', function ($scope, $modal, $rootScope, $state, $stateParams, QuanLyMenuService) {
        $scope.createWidget = false;
        $scope.grid = {};
        $scope.isEdit = false;
        $scope.resultList = [];
        $scope.dataSource = new kendo.data.DataSource({
            transport: {
                read: function (options) {
                    return QuanLyMenuService.getListWebGroup().then(function (result) {
                        options.success(result.data);
                    });
                }
            }
        });
        $scope.mainGridOptions = {
            sortable: true,
            columns: [{ field: "Name", title: "Danh sách Nhóm người dùng" },
            {
                template: "<div style='width: 30px;'><button ng-click='Edit(\"#:data.Id #\")' class='btn btn-block btn-success btn-xs'><i class='fa fa-pencil'></i>  </button></div>",
                width: "70px"
            }],
        };
        $scope.Edit = function (Id) {

            if (Id == "") {
                alert("Bạn chưa chọn phần tử");
                return;
            }
            var modalInstance = $modal.open({
                animation: true,
                templateUrl: '/app/components/QuanLyMenu/detail_webGroup.html',
                controller: 'webGroupDetailController',
                resolve: {
                    id: function () {
                        return Id;
                    }
                }
            }).result.then(function () {
            });
        };
    });

    app.controller('webGroupDetailController', function ($scope, $modalInstance, id, QuanLyMenuService) {
        $scope.title = "Quản lý";
        $scope.obj = {};
        $scope.parentMenuList = {};
        $scope.options = {
            format: "n0",
            min: 0
        }
        function checkedNodeIds(nodes, checkedNodes) {
            for (var i = 0; i < nodes.length; i++) {
                if (nodes[i].checked) {
                    $scope.obj.WebMenuIds.push(nodes[i].Id);
                }

                if (nodes[i].hasChildren) {
                    checkedNodeIds(nodes[i].children.view(), $scope.obj.WebMenuIds);
                }
            }
        }
        function onCheck() {
            $scope.obj.WebMenuIds = [];
            var treeView = $scope.menuTree,
             message;
            checkedNodeIds(treeView.dataSource.view(), $scope.obj.WebMenuIds);
        }
        $scope.treeOptions = {
            checkboxes: {
                checkChildren: true
            },
            dataTextField: ["Name", "Name"],
            check: onCheck,
            dataBound: treeDataBound
        };
        function treeDataBound(e) {
            this.expand(".k-item");
        }
        QuanLyMenuService.getWebMenuHierarchy(id).then(function (result) {
            $scope.treeData = new kendo.data.HierarchicalDataSource({
                data: result.data
            });

        });
        QuanLyMenuService.getWebGroup(id).then(function (result) {
            $scope.obj = result.data;
        });
        $scope.save = function () {
            QuanLyMenuService.SaveWebGroup($scope.obj).then(function (result) {
                if (result == 1) {
                    alert("Thành công!");
                    $modalInstance.close();
                }
                else {
                    alert("Thất bại!");
                }

            });
        };

        $scope.cancel = function () {
            $modalInstance.dismiss('cancel');
        };
    });


    app.controller('menuRoleController', function ($scope, $modal, $rootScope, QuanLyMenuService) {
        $scope.createWidget = false;
        $scope.grid = {};
        $scope.isEdit = false;
        $scope.resultList = [];
        $scope.dataSource = new kendo.data.TreeListDataSource({
            transport: {
                read: function (options) {
                    return QuanLyMenuService.getWebMenuTreeList().then(function (result) {
                        options.success(result.data);
                    });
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

            }
        });
        $scope.mainGridOptions = {
            sortable: true,
            filterable: {
                messages: {
                    info: "Lọc bởi : ",
                    filter: "Lọc",
                    clear: "Xóa"
                },
                extra: false,
                operators: {
                    string: {
                        contains: "Từ khóa"
                    }
                }
            },
            columns: [{ field: "Name", title: "Danh sách Menu" },
            {
                template: "<div style='width: 30px;'><button ng-click='Edit(\"#:data.Id #\")' class='btn btn-block btn-success btn-xs'><i class='fa fa-pencil'></i>  </button></div>",
                width: "70px"
            }],
        };
        $scope.Edit = function (Id) {

            if (Id == "") {
                alert("Bạn chưa chọn phần tử");
                return;
            }
            var modalInstance = $modal.open({
                animation: true,
                templateUrl: '/app/components/QuanLyMenu/detail.html',
                controller: 'menuRoleDetailController',
                resolve: {
                    id: function () {
                        return Id;
                    }
                }
            }).result.then(function () {
                QuanLyMenuService.getWebMenuTreeList().then(function (result) {
                    $scope.grid.dataSource.read();
                });
            });
        };
    });

    app.controller('menuRoleDetailController', function ($scope, $modalInstance, id, QuanLyMenuService) {
        $scope.title = "Quản lý";
        $scope.obj = {};
        $scope.parentMenuList = {};
        $scope.options = {
            format: "n0",
            min: 0
        }
        QuanLyMenuService.getObject(id).then(function (result) {
            $scope.obj = result.data;
            $scope.hasParent = $scope.obj.ParentId == MANAGER.GUID_EMPTY ? 0 : 1;
        });
        QuanLyMenuService.getListParentMenu().then(function (result) {
            $scope.parentMenuList = result.data;
        });
        $scope.save = function () {
            QuanLyMenuService.Save($scope.obj).then(function (result) {
                if (result == 1) {
                    alert("Thành công!");
                    $modalInstance.close();
                }
                else {
                    alert("Thất bại!");
                }

            });
        };

        $scope.cancel = function () {
            $modalInstance.dismiss('cancel');
        };
    });
});