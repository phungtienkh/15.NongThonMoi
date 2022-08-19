define(['app/app'], function (app) {
    "use strict";

    app.factory('NhomTieuChiService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetAll = function () {
            return $http.get('/Api/NhomTieuChiApi/GetAll');
        }
        serviceResult.GetById = function (id) {
            return $http.get('/Api/NhomTieuChiApi/GetById?id=' + id);
        }
        serviceResult.GetByBoTieuChiId = function (boTieuChiId) {
            return $http.get('/Api/NhomTieuChiApi/GetByBoTieuChiId?boTieuChiId=' + boTieuChiId);
        }
        serviceResult.PutInsert = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/NhomTieuChiApi/PutInsert',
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
                url: '/Api/NhomTieuChiApi/PostUpdate',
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
                url: '/Api/NhomTieuChiApi/Delete',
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