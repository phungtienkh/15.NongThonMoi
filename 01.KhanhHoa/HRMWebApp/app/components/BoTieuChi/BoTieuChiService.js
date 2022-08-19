define(['app/app'], function (app) {
    "use strict";

    app.factory('BoTieuChiService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetAll = function () {
            return $http.get('/Api/BoTieuChiApi/GetAll');
        }
        serviceResult.GetById = function (id) {
            return $http.get('/Api/BoTieuChiApi/GetById?id=' + id);
        }
        serviceResult.GetByYear = function (year, userId) {
            return $http.get('/Api/BoTieuChiApi/GetByYear?Year=' + year + '&UserId=' + userId);
        }
        serviceResult.GetByYearOnly = function (year) {
            return $http.get('/Api/BoTieuChiApi/GetByYearOnly?Year=' + year );
        }
        serviceResult.PutInsert = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/BoTieuChiApi/PutInsert',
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
                url: '/Api/BoTieuChiApi/PostUpdate',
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
                url: '/Api/BoTieuChiApi/Delete',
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