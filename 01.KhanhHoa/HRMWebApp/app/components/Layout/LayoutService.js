define(['app/app'], function (app) {
    "use strict";

    app.factory('LayoutService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};

        serviceResult.PostUpdatePassword = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Post',
                url: '/Api/WebUserApi/PostUpdatePassword',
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