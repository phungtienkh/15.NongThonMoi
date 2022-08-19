define(['app/app'], function (app) {
    "use strict";

    app.factory('WebUserService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetListUser = function () {
            return $http.get('/Api/WebUserApi/GetListUser');
        }
        serviceResult.GetUserById = function (id) {
            return $http.get('/Api/WebUserApi/GetUserById?id=' + id);
        }
        serviceResult.PutInsertUser = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/WebUserApi/PutInsertUser',
                data: Obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }
        serviceResult.PostUpdateUser = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Post',
                url: '/Api/WebUserApi/PostUpdateUser',
                data: Obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }
        serviceResult.DeleteUser = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Delete',
                url: '/Api/WebUserApi/DeleteUser',
                headers: {
                    'Content-Type': 'application/json; charset=utf8'
                },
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