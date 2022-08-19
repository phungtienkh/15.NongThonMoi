define(['app/app', 'app/components/DonVi/DonViService'], function (app) {
    "use strict";

    app.controller('DonViController', function ($scope, $modal, $rootScope, $state, $stateParams, DonViService) {

    });
    app.controller('DonViDetailsController', function ($scope, $modal, $modalInstance, $rootScope, $state, $stateParams, DonVi, DonViService) {
        $scope.DonVi = angular.copy(DonVi);
        if (DonVi != null)
            $scope.DonVi.ParentId = $scope.DonVi.parentId;
        $scope.CbListDonViData = {
            dataTextField: "TenDonVi",
            dataValueField: "Id",
            placeholder: "Chọn đơn vị lớn...",
            valuePrimitive: true,
            autoBind: false,
            dataSource: {
                transport: {
                    read: function (options) {
                        return DonViService.GetListDonVi().then(res => {
                            options.success(res.data);
                            $scope.DonVi = angular.copy(DonVi);
                            if (DonVi != null)
                                $scope.DonVi.ParentId = $scope.DonVi.parentId;
                            //$scope.$apply();
                        });
                    }
                }
            }
        }
        $scope.Save = function () {
            if ($scope.DonVi.ParentId != undefined)
                DonViService.SaveOrUpdate($scope.DonVi).then(res => {
                    if (res.data == 1) {
                        Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                        $modalInstance.close();
                    }
                })
        }
    });

});