define(['app/app'], function (app) {
    "use strict";

    app.factory('QuanLyMenuService', ['$http', '$q', function ($http, $q) {

        var serviceResult = {};
        //WebMenu
        serviceResult.getObject = function (id) {
            return $http.get('/Api/MenuRoleApi/GetObject?id=' + id);
        };
        serviceResult.getWebMenuTreeList = function () {
            return $http.get('/Api/MenuRoleApi/GetWebMenuTreeList');
        };
        serviceResult.getListParentMenu = function () {
            return $http.get('/Api/MenuRoleApi/GetListParentMenu');
        };
        serviceResult.Save = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/MenuRoleApi/Put',
                data: Obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        //WebGroup
        serviceResult.getWebGroup = function (id) {
            return $http.get('/Api/MenuRoleApi/GetWebGroup?id=' + id);
        };
        serviceResult.getListWebGroup = function () {
            return $http.get('/Api/MenuRoleApi/GetListWebGroup');
        };
        serviceResult.getWebMenuHierarchy = function (webGroupId) {
            return $http.get('/Api/MenuRoleApi/GetWebMenuHierarchy?webGroupId=' + webGroupId);
        };
        serviceResult.SaveWebGroup = function (Obj) {
            var deferred = $q.defer();
            $http({
                method: 'Put',
                url: '/Api/MenuRoleApi/PutWebGroup',
                data: Obj
            }).success(function (result) {
                deferred.resolve(result);
            });
            return deferred.promise;
        }
        return serviceResult;
    }]);
});