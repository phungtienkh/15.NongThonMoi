define(['app/app', 'app/components/TieuChi/TieuChiService', 'app/components/NhomTieuChi/NhomTieuChiService', 'app/components/NoiDungTieuChi/NoiDungTieuChiController'], function (app) {
    "use strict";

    app.controller('TieuChiController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, TieuChiService, NhomTieuChiService, nhomTieuChiId, boTieuChiId) {
        $scope.nhomTieuChiId = nhomTieuChiId;
        $scope.GetList = function () {
            NhomTieuChiService.GetById(nhomTieuChiId).then(function (res) {
                $scope.obj = res.data;
            })
            TieuChiService.GetByNhomTieuChiId(nhomTieuChiId).then(function (res) {
                $scope.list = res.data;
            })
        }
        if (nhomTieuChiId != null)
            $scope.GetList();
        else {
            $scope.obj = {};
            $scope.obj.BoTieuChiId = boTieuChiId;
        }

        $scope.Edit = function (id) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/NoiDungTieuChi/NoiDungTieuChi.html',
                controller: 'NoiDungTieuChiController',
                size: 'lg',
                resolve: {
                    tieuChiId: function () {
                        return id;
                    },
                    nhomTieuChiId: function () {
                        return nhomTieuChiId;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.New = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/NoiDungTieuChi/NoiDungTieuChi.html',
                controller: 'NoiDungTieuChiController',
                size: 'lg',
                resolve: {
                    tieuChiId: function () {
                        return null;
                    },
                    nhomTieuChiId: function () {
                        return nhomTieuChiId;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.Remove = function (item) {
            if (!confirm("Bạn chắc chắn muốn xóa?"))
                return;
            TieuChiService.Delete(item).then(function (res) {
                if (res == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $scope.GetList();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Update = function () {
            NhomTieuChiService.PostUpdate($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Insert = function () {
            NhomTieuChiService.PutInsert($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
    });
});