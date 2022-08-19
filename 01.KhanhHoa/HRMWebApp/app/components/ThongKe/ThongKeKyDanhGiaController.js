define(['app/app', 'app/components/KyDanhGia/KyDanhGiaService', 'app/components/BoTieuChi/BoTieuChiService'], function (app) {
    "use strict";

    app.controller('ThongKeKyDanhGiaController', function ($scope, $modal, $rootScope, $state, $stateParams, KyDanhGiaService) {
        KyDanhGiaService.GetKyDanhGiaNam().then(function (res) {
            $scope.namList = res.data;
            if ($scope.namList.length > 0) {
                $scope.nam = $scope.namList.filter(q => q == new Date().getFullYear())[0] || $scope.namList[0];
            }
            $scope.GetKyDanhGia();
        });
        $scope.GetKyDanhGia = function () {
            if ($scope.nam != null) {
                KyDanhGiaService.GetKyDanhGiaTheoNam($scope.nam).then(function (res) {
                    $scope.kyDanhGiaList = res.data;
                })
            }
        }
        $scope.ShowBoTieuChi = function (kyDanhGia) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/ThongKe/BoTieuChi.html',
                controller: 'ThongKeBoTieuChiController',
                size: 'lg',
                resolve: {
                    kyDanhGia: function () {
                        return kyDanhGia;
                    }
                }
            }).result.then(function () {
            });
        }
    });
    app.controller('ThongKeBoTieuChiController', function ($scope, $modal, $rootScope, $state, $stateParams, $modalInstance, kyDanhGia, BoTieuChiService) {
        $scope.kyDanhGia = kyDanhGia;
        BoTieuChiService.GetByYearOnly(kyDanhGia.Nam).then(function (res) {
            $scope.list = res.data;
        });
    });
});