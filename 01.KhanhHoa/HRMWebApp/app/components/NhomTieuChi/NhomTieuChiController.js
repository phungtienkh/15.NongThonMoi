define(['app/app', 'app/components/NhomTieuChi/NhomTieuChiService', 'app/components/BoTieuChi/BoTieuChiService', 'app/components/TieuChi/TieuChiController', 'app/components/KyDanhGia/KyDanhGiaService', 'app/components/WebUser/WebUserService'], function (app) {
    "use strict";

    app.controller('NhomTieuChiController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, NhomTieuChiService, BoTieuChiService, boTieuChiId, KyDanhGiaService, WebUserService) {
        $scope.boTieuChiId = boTieuChiId;
        $scope.selectedNam = [];
        $scope.selectedUser = [];
        //$scope.namList = res.data;


        $scope.GetList = function () {
            BoTieuChiService.GetById(boTieuChiId).then(function (res) {
                $scope.obj = res.data;
                if (isNaN($scope.obj.NamApDung * 1))
                    $scope.selectedNam = $scope.obj.NamApDung.split(",");
                else
                    $scope.selectedNam = $scope.obj.NamApDung;
                if ($scope.obj.WebUserRole.indexOf(",") != -1 && $scope.obj.WebUserRole != null)
                    $scope.selectedUser = $scope.obj.WebUserRole.split(",");
                else
                    $scope.selectedUser = $scope.obj.WebUserRole;



            })
            NhomTieuChiService.GetByBoTieuChiId(boTieuChiId).then(function (res) {
                $scope.list = res.data;
            })
        }

        $scope.namList = {
            placeholder: "Chọn năm...",
            valuePrimitive: true,
            autoBind: false,
            dataSource: {
                transport: {
                    read: function (options) {
                        return KyDanhGiaService.GetKyDanhGiaNam().then(res => {
                            options.success(res.data);
                        })
                    }
                }
            },
            change: function () {
                if (this.value().toString().indexOf("ALL") != -1) {
                    $scope.selectedNam = ["ALL"];
                    this.refresh();
                }
            }
        };


        $scope.listUser = {
            placeholder: "Phân quyền Tài khoản...",
            valuePrimitive: true,
            autoBind: false,
            dataSource: {
                transport: {
                    read: function (options) {
                        return WebUserService.GetListUser().then(function (res) {
                            res.data = res.data.filter(e => e.WebGroupId == '00000000-0000-0000-0000-000000000002');
                            res.data.push({ Id: "ALL", UserName: "Tất cả" });
                            options.success(res.data);
                        })
                    }
                }
            },
            change: function () {
                if (this.value().toString().indexOf("ALL") != -1) {
                    $scope.selectedUser = ["ALL"];
                }
                this.refresh();
            }
        };


        if (boTieuChiId != null)
            $scope.GetList();
        else {
            $scope.obj = {};
        }

        $scope.Edit = function (id) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/TieuChi/TieuChi.html',
                controller: 'TieuChiController',
                size: 'lg',
                resolve: {
                    nhomTieuChiId: function () {
                        return id;
                    },
                    boTieuChiId: function () {
                        return boTieuChiId;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.New = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/TieuChi/TieuChi.html',
                controller: 'TieuChiController',
                size: 'lg',
                resolve: {
                    nhomTieuChiId: function () {
                        return null;
                    },
                    boTieuChiId: function () {
                        return boTieuChiId;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.Remove = function (item) {
            if (!confirm("Bạn chắc chắn muốn xóa?"))
                return;
            NhomTieuChiService.Delete(item).then(function (res) {
                if (res == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $scope.GetList();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Update = function () {
            $scope.obj.NamApDung = $scope.selectedNam.toString();
            $scope.obj.WebUserRole = $scope.selectedUser.toString();
            BoTieuChiService.PostUpdate($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Insert = function () {
            $scope.obj.NamApDung = $scope.selectedNam.toString();
            $scope.obj.WebUserRole = $scope.selectedUser.toString();
            BoTieuChiService.PutInsert($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
    });
});