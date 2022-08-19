define(['app/app'], function (app) {
    "use strict";

    app.factory('NoiDungTieuChiService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetAll = function () {
            return $http.get('/Api/NoiDungTieuChiApi/GetAll');
        }
        serviceResult.GetById = function (id) {
            return $http.get('/Api/NoiDungTieuChiApi/GetById?id=' + id);
        }
        serviceResult.GetByTieuChiId = function (tieuChiId) {
            return $http.get('/Api/NoiDungTieuChiApi/GetByTieuChiId?tieuChiId=' + tieuChiId);
        }
        serviceResult.PutInsert = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/NoiDungTieuChiApi/PutInsert',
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
                url: '/Api/NoiDungTieuChiApi/PostUpdate',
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
                url: '/Api/NoiDungTieuChiApi/Delete',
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