define(['app/app'], function (app) {
    "use strict";

    app.factory('CanCuPhapLyService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetAll = function () {
            return $http.get('/Api/CanCuPhapLyApi/GetAll');
        }
        serviceResult.GetById = function (id) {
            return $http.get('/Api/CanCuPhapLyApi/GetById?id=' + id);
        }
        serviceResult.SaveOrUpdate = function (obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/CanCuPhapLyApi/PutSaveOrUpdate',
                data: obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        serviceResult.Delete = function (obj) {
            var deferred = $q.defer();
            $http({
                method: 'Delete',
                url: '/Api/CanCuPhapLyApi/Delete',
                headers: {
                    'Content-Type': 'application/json; charset=utf8'
                },
                data: obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        return serviceResult;
    }]);
});