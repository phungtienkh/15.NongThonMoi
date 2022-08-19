define(['app/app', 'app/components/QuanLyDanhGia/QuanLyDanhGiaService', 'app/components/WebUser/WebUserService', 'app/components/DanhGia/DanhGiaService', 'app/components/KyDanhGia/KyDanhGiaService', 'app/components/KyDanhGia/KyDanhGiaController', 'app/components/BoTieuChi/BoTieuChiService'], function (app) {
    "use strict";

    app.controller('QuanLyDanhGiaController', function ($scope, $modal, $rootScope, $state, $stateParams, QuanLyDanhGiaService) {
        $scope.nam = new Date().getFullYear();
        $scope.GetKyDanhGia = function () {
            QuanLyDanhGiaService.GetKyDanhGiaTheoNam($scope.nam).then(function (res) {
                $scope.kyDanhGiaList = res.data;
            })
        }
        $scope.GetKyDanhGia();

        $scope.detail = function (kyDanhGia) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/QuanLyDanhGia/QuanLyDanhGia.BoTieuChi.html',
                controller: 'BoTieuChiUnlockController',
                size: 'lg',
                resolve: {
                    kyDanhGia: function () {
                        return kyDanhGia;
                    },
                }
            }).result.then(function () {
                $modalInstance.close();
            });
        }

        $scope.Edit = function (kyDanhGia) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/QuanLyDanhGia/QuanLyDanhGia.KyDanhGia.Detail.html',
                controller: 'QuanLyDanhGiaKyDanhGiaDetail',
                size: 'lg',
                resolve: {
                    kyDanhGia: function () {
                        return kyDanhGia;
                    }
                }
            }).result.then(function () {
                $scope.GetKyDanhGia();
            });;
        }

        $scope.TaoKyDanhGia = function () {
            if (isNaN($scope.nam) || $scope.nam < 2000 || $scope.nam > 3000) {
                Notify('Năm không hợp lệ!', 'top-right', '3000', 'custom', 'fa-warning', true);
                return;
            }
            if (!confirm('Bạn chắc chắn muốn tạo kỳ đánh giá năm ' + $scope.nam))
                return;
            QuanLyDanhGiaService.PutInsertTheoQuy($scope.nam).then(res => {
                if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $scope.GetKyDanhGia();
                } else if (res.data == 2) {
                    Notify('Đã có kỳ đánh giá năm ' + $scope.nam, 'top-right', '3000', 'custom', 'fa-warning', true);
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            })
        }
    });

    app.controller('QuanLyDanhGiaDetailController', function ($scope, $modal, $rootScope, $state, $stateParams, $modalInstance, WebUserService, kyDanhGia,BoTieuChiId, DanhGiaService) {
        $scope.kyDanhGia = kyDanhGia;
        $scope.BoTieuChiId = BoTieuChiId;
        function GetListXaPhuong() {
            DanhGiaService.GetListXaPhuongTheoKyDanhGia($scope.kyDanhGia.Id, $scope.BoTieuChiId).then(function (res) {
                $scope.users = res.data.filter(q => q.DonVi != null);
                $scope.users.forEach(function (user) {
                    if (user.NgayHuyenKhoa != null) {
                        user.NgayHuyenKhoa = moment(user.NgayHuyenKhoa).format("DD/MM/YYYY");
                    }
                    if (user.NgayXaKhoa != null) {
                        user.NgayXaKhoa = moment(user.NgayXaKhoa).format("DD/MM/YYYY");
                    }
                })
            });
        }
        GetListXaPhuong();
        $scope.Unlock = function (webUserId, type) {
            if (!confirm(`Bạn muốn mở khóa để cấp ${$scope.type == 1 ? 'xã' : 'huyện'} đánh giá lại?`))
                return;

            DanhGiaService.PostHuyKhoa2(webUserId, $scope.kyDanhGia.Id, $scope.BoTieuChiId, type).then(res => {
                if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    GetListXaPhuong();
                    //$scope.$apply();
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            }, error => {
                Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }


        $scope.detail = function (kyDanhGia, UserId) {

            $modalInstance.close();
            $state.go("root.danhgia", { kyDanhGiaId: kyDanhGia.Id, BoTieuChiId: $scope.BoTieuChiId, userId: UserId });
            //$modal.open({
            //    animation: true,
            //    templateUrl: '/app/components/KyDanhGia/BoTieuChi.KyDanhGia.Detail.html',
            //    controller: 'BoTieuChiKyDanhGiaDetailController',
            //    size: 'lg',
            //    resolve: {
            //        kyDanhGia: function () {
            //            return kyDanhGia;
            //        },
            //        UserId: function () {
            //            return UserId;
            //        }
            //    }
            //}).result.then(function () {
            //    $modalInstance.close();
            //});
        }

    });

    app.controller('QuanLyDanhGiaKyDanhGiaDetail', function ($scope, $modal, $rootScope, $state, $stateParams, $modalInstance, QuanLyDanhGiaService, kyDanhGia) {
        $scope.kyDanhGia = angular.copy(kyDanhGia);
        $scope.kyDanhGia.TuNgay = moment($scope.kyDanhGia.TuNgay).format("DD/MM/YYYY");
        $scope.kyDanhGia.DenNgay = moment($scope.kyDanhGia.DenNgay).format("DD/MM/YYYY");
        $scope.kyDanhGia.NgayKhoaXa = moment($scope.kyDanhGia.NgayKhoaXa).format("DD/MM/YYYY");
        $scope.Update = function () {
            $scope.kyDanhGia.TuNgay = moment($scope.kyDanhGia.TuNgay, "DD/MM/YYYY").format("YYYY/MM/DD");
            $scope.kyDanhGia.DenNgay = moment($scope.kyDanhGia.DenNgay, "DD/MM/YYYY").format("YYYY/MM/DD");
            $scope.kyDanhGia.NgayKhoaXa = moment($scope.kyDanhGia.NgayKhoaXa, "DD/MM/YYYY").format("YYYY/MM/DD");
            QuanLyDanhGiaService.PutUpDate($scope.kyDanhGia).then(res => {
                if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }

                $modalInstance.close();
            }, error => {
                Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                $modalInstance.close();
            })
        }
    });

    app.controller('BoTieuChiUnlockController', function ($scope, $modal, $rootScope, $state, $stateParams, $modalInstance, QuanLyDanhGiaService, kyDanhGia, BoTieuChiService, DanhGiaService) {
        $scope.kyDanhGia = kyDanhGia;
        BoTieuChiService.GetByYearOnly(kyDanhGia.Nam).then(function (res) {
            $scope.list = res.data;
        });

        $scope.BoTieuChiClicked = function (BoTieuChiId) {
            $modal.open({
                animation: true,
                templateUrl: '/app/components/QuanLyDanhGia/QuanLyDanhGia.Detail.html',
                controller: 'QuanLyDanhGiaDetailController',
                size: 'lg',
                resolve: {
                    kyDanhGia: function () {
                        return kyDanhGia;
                    },
                    BoTieuChiId: function () {
                        return BoTieuChiId;
                    }
                }
            }).result.then(function () {
                $modalInstance.close();
            });
        }
    });
});