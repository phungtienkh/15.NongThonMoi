define(['app/app'], function (app) {
    "use strict";

    app.factory('KyDanhGiaService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetKyDanhGia = function () {
            return $http.get('/Api/KyDanhGiaApi/GetKyDanhGia');
        }
        serviceResult.GetKyDanhGiaTheoNam = function (nam) {
            return $http.get('/Api/KyDanhGiaApi/GetKyDanhGiaTheoNam?nam=' + nam);
        }
        serviceResult.GetKyDanhGiaById = function (id) {
            return $http.get('/Api/KyDanhGiaApi/GetKyDanhGiaById?id=' + id);
        }
        serviceResult.GetKyDanhGiaNam = function () {
            return $http.get('/Api/KyDanhGiaApi/GetKyDanhGiaNam');
        }
        return serviceResult;
    }]);
});