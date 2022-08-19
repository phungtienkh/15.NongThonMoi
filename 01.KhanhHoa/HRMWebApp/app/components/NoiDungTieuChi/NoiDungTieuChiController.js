define(['app/app', 'app/components/NoiDungTieuChi/NoiDungTieuChiService', 'app/components/TieuChi/TieuChiService'], function (app) {
    "use strict";

    app.controller('NoiDungTieuChiController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, NoiDungTieuChiService, TieuChiService, tieuChiId, nhomTieuChiId) {
        $scope.tieuChiId = tieuChiId;
        $scope.GetList = function () {
            TieuChiService.GetById(tieuChiId).then(function (res) {
                $scope.obj = res.data;
            })
            NoiDungTieuChiService.GetByTieuChiId(tieuChiId).then(function (res) {
                $scope.list = res.data;
            })
        }
        if (tieuChiId != null)
            $scope.GetList();
        else {
            $scope.obj = {};
            $scope.obj.NhomTieuChiId = nhomTieuChiId;
        }

        $scope.Edit = function (id) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/NoiDungTieuChi/NoiDungTieuChi.Detail.html',
                controller: 'NoiDungTieuChiDetailController',
                size: 'lg',
                resolve: {
                    id: function () {
                        return id;
                    },
                    tieuChiId: function () {
                        return tieuChiId;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.New = function () {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/NoiDungTieuChi/NoiDungTieuChi.Detail.html',
                controller: 'NoiDungTieuChiDetailController',
                size: 'lg',
                resolve: {
                    id: function () {
                        return null;
                    },
                    tieuChiId: function () {
                        return tieuChiId;
                    }
                }
            }).result.then(function (result) {
                $scope.GetList();
            });
        }
        $scope.Remove = function (item) {
            if (!confirm("Bạn chắc chắn muốn xóa?"))
                return;
            NoiDungTieuChiService.Delete(item).then(function (res) {
                if (res == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $scope.GetList();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Update = function () {
            TieuChiService.PostUpdate($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Insert = function () {
            TieuChiService.PutInsert($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
    });

    app.controller('NoiDungTieuChiDetailController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, NoiDungTieuChiService, id, tieuChiId) {
        $scope.id = id;
        $scope.Get = function () {
            NoiDungTieuChiService.GetById(id).then(function (res) {
                $scope.obj = res.data;
            })
        }
        if (id != null)
            $scope.Get();
        else {
            $scope.obj = {};
            $scope.obj.TieuChiId = tieuChiId;
        }

        $scope.Update = function () {
            NoiDungTieuChiService.PostUpdate($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
        $scope.Insert = function () {
            NoiDungTieuChiService.PutInsert($scope.obj).then(function (res) {
                if (res == 1) {
                    $modalInstance.close();
                }
                else
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }
    });
});