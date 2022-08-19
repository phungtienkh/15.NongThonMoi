define(['app/app'], function (app) {
    "use strict";

    app.factory('DonViService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.GetListDonVi = function () {
            return $http.get('/Api/DonViApi/GetAll');
        }
        serviceResult.SaveOrUpdate = function (obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/DonViApi/PutSaveOrUpdate',
                data: obj
            }).then(function (result) {
                deferred.resolve(result);
            }, function (error) {
                deferred.reject(error);
            });
            return deferred.promise;
        }
        serviceResult.Delete = function (obj) {
            var deferred = $q.defer();
            $http({
                method: 'Delete',
                url: '/Api/DonViApi/Delete',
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