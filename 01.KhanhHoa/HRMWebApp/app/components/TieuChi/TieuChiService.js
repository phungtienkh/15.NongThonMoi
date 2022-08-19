define(['app/app'], function (app) {
    "use strict";

    app.factory('TieuChiService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetAll = function () {
            return $http.get('/Api/TieuChiApi/GetAll');
        }
        serviceResult.GetById = function (id) {
            return $http.get('/Api/TieuChiApi/GetById?id=' + id);
        }
        serviceResult.GetByNhomTieuChiId = function (nhomTieuChiId) {
            return $http.get('/Api/TieuChiApi/GetByNhomTieuChiId?nhomTieuChiId=' + nhomTieuChiId);
        }
        serviceResult.PutInsert = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/TieuChiApi/PutInsert',
                data: Obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        serviceResult.PostUpdate = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Post',
                url: '/Api/TieuChiApi/PostUpdate',
                data: Obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        serviceResult.Delete = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Delete',
                url: '/Api/TieuChiApi/Delete',
                headers: {
                    'Content-Type': 'application/json; charset=utf8'
                },
                data: Obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        return serviceResult;
    }]);
});