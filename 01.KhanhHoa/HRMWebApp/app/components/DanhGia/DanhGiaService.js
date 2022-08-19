define(['app/app'], function (app) {
    "use strict";

    app.factory('DanhGiaService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetDanhGia = function (userHienTaiId, userDanhGiaId, kyDanhGiaId,BoTieuChiId) {
            return $http.get('/Api/DanhGiaApi/GetDanhGia?userHienTaiId=' + userHienTaiId + '&userDanhGiaId=' + userDanhGiaId + '&kyDanhGiaId=' + kyDanhGiaId + '&BoTieuChiId=' + BoTieuChiId);
        }
        serviceResult.PostDanhGia = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Post',
                url: '/Api/DanhGiaApi/PostDanhGia',
                data: Obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }
        serviceResult.GetDanhMucDanhGia = function () {
            return $http.get('/Api/DanhGiaApi/GetDanhMucDanhGia');
        }
        serviceResult.GetListXaPhuongTheoKyDanhGia = function (kyDanhGiaId, BoTieuChiId) {
            return $http.get('/Api/DanhGiaApi/GetListXaPhuongTheoKyDanhGia?kyDanhGiaId=' + kyDanhGiaId + '&BoTieuChiId=' + BoTieuChiId);
        }
        serviceResult.PostHuyKhoa = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Post',
                url: '/Api/DanhGiaApi/PostHuyKhoa',
                data: Obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }
        serviceResult.SaveFileXaPhuong = function (fileId, danhGiaId) {
            return $http.get('/Api/DanhGiaApi/GetUpdateDanhGiaFileXaPhuong?danhGiaId=' + danhGiaId + '&fileId=' + fileId);
        }
        serviceResult.SaveFileHuyen = function (fileId, danhGiaId) {
            return $http.get('/Api/DanhGiaApi/GetUpdateDanhGiaFileHuyen?danhGiaId=' + danhGiaId + '&fileId=' + fileId);
        }
        serviceResult.PostHuyKhoa2 = function (webUserId, kyDanhGiaId, BoTieuChiId, type) {
            return $http.post('/Api/DanhGiaApi/PostHuyKhoa2?webUserId=' + webUserId + '&kyDanhGiaId=' + kyDanhGiaId + '&BoTieuChiId=' + BoTieuChiId + '&type=' + type);
        }
        serviceResult.XoaFileXaPhuong = function (danhGiaId) {
            return $http.get('/Api/DanhGiaApi/getXoaFileXaPhuong?danhGiaId=' + danhGiaId);
        }
        serviceResult.XoaFileHuyen = function (danhGiaId) {
            return $http.get('/Api/DanhGiaApi/getXoaFileHuyen?danhGiaId=' + danhGiaId);
        }
        return serviceResult;
    }]);
});