define(['app/app'], function (app) {
    "use strict";

    app.factory('QuanLyDanhGiaService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetKyDanhGia = function () {
            return $http.get('/Api/KyDanhGiaApi/GetKyDanhGia');
        }
        serviceResult.GetKyDanhGiaTheoNam = function (nam) {
            return $http.get('/Api/KyDanhGiaApi/GetKyDanhGiaTheoNam?nam=' + nam);
        }
        serviceResult.PutInsertTheoQuy = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/KyDanhGiaApi/PutInsertTheoQuy?nam=' + Obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }

        serviceResult.PutUpDate = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/KyDanhGiaApi/PutUpDate',
                data: Obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }

        return serviceResult;
    }]);
});