define(['app/app'], function (app) {
    "use strict";

    app.factory('ThongKeService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.ThongKe = function (kyDanhGiaId, BoTieuChiId) {
            return $http.get('/Api/ThongKeApi/ThongKe?kyDanhGiaId=' + kyDanhGiaId + '&BoTieuChiId=' + BoTieuChiId);
        };

        return serviceResult;
    }]);
});