define(['app/app', 'app/components/KyDanhGia/KyDanhGiaService', 'app/components/WebUser/WebUserService', 'app/components/BoTieuChi/BoTieuChiService'], function (app) {
    "use strict";

    app.controller('KyDanhGiaController', function ($scope, $modal, $rootScope, $state, $stateParams, KyDanhGiaService) {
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

        $scope.detail = function (kyDanhGia) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/KyDanhGia/KyDanhGia.Detail.html',
                controller: 'KyDanhGiaDetailController',
                size: 'lg',
                resolve: {
                    kyDanhGia: function () {
                        return kyDanhGia;
                    }
                }
            });
        }

        $scope.ShowBoTieuChi = function (kyDanhGia) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/KyDanhGia/BoTieuChiKy.html',
                controller: 'BoTieuChiKyController',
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

    app.controller('KyDanhGiaDetailController', function ($scope, $modal, $rootScope, $state, $stateParams, c, KyDanhGiaService, WebUserService, kyDanhGia) {
        $scope.kyDanhGia = kyDanhGia;
        WebUserService.GetListUser().then(function (res) {
            $scope.users = res.data.filter(q => q.DonVi != null && q.DonVi.Parent.Id == $rootScope.session.DonViId);
        });

        $scope.ShowBoTieuChi = function (kyDanhGia, UserId) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/KyDanhGia/BoTieuChi.KyDanhGia.Detail.html',
                controller: 'BoTieuChiKyDanhGiaDetailController',
                size: 'lg',
                resolve: {
                    kyDanhGia: function () {
                        return kyDanhGia;
                    },
                    UserId: function () {
                        return UserId;
                    }
                }
            }).result.then(function () {
                $modalInstance.close();
            });
        }
    });

    app.controller('BoTieuChiKyController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, KyDanhGiaService, WebUserService, kyDanhGia, BoTieuChiService) {
        $scope.kyDanhGia = kyDanhGia;
        BoTieuChiService.GetByYear(kyDanhGia.Nam, $rootScope.session.UserId).then(function (res) {
                $scope.list = res.data;
        });

        $scope.ClickBoTieuChi = function (KyDanhGia, BoTieuChiId) {
            $modalInstance.close();
            $state.go("root.danhgia", { kyDanhGiaId: KyDanhGia.Id, BoTieuChiId: BoTieuChiId });
        }
    });

    app.controller('BoTieuChiKyDanhGiaDetailController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, KyDanhGiaService, WebUserService, kyDanhGia, BoTieuChiService, UserId) {
        $scope.kyDanhGia = kyDanhGia;
        $scope.UserId = UserId;
        BoTieuChiService.GetByYear(kyDanhGia.Nam, $scope.UserId).then(function (res) {
            $scope.list = res.data;
        });

        $scope.ClickBoTieuChi = function (KyDanhGia, BoTieuChiId) {
            $modalInstance.close();
            $state.go("root.danhgia", { kyDanhGiaId: KyDanhGia.Id, BoTieuChiId: BoTieuChiId, userId: UserId });
        }
    });
});