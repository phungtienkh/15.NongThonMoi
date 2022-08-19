define(['app/app', 'app/components/ThongKe/ThongKeService', 'app/components/KyDanhGia/KyDanhGiaService'], function (app) {
    "use strict";

    app.controller('ThongKeController', function ($scope, $modal, $rootScope, $state, $stateParams, ThongKeService, KyDanhGiaService) {
        $scope.kyDanhGiaId = $stateParams.kyDanhGiaId;
        $scope.BoTieuChiId = $stateParams.BoTieuChiId;
        KyDanhGiaService.GetKyDanhGiaById($scope.kyDanhGiaId).then(res => {
            $scope.kyDanhGia = res.data;
        })
        $scope.get = function () {
            $scope.IsLoading = true;
            ThongKeService.ThongKe($scope.kyDanhGiaId, $scope.BoTieuChiId).then(res => {
                $scope.obj = res.data;
                $scope.IsLoading = false;
            })
        }
        $scope.get();

        $scope.exportTableToExcel = function (tableID, filename) {
            var downloadLink;
            var dataType = 'application/vnd.ms-excel';
            var tableSelect = document.getElementById(tableID);
            var tableHTML = tableSelect.outerHTML.replace(/ /g, '%20');

            // Specify file name
            filename = filename ? filename + '.xls' : 'excel_data.xls';

            // Create download link element
            downloadLink = document.createElement("a");

            document.body.appendChild(downloadLink);

            if (navigator.msSaveOrOpenBlob) {
                var blob = new Blob(['\ufeff', tableHTML], {
                    type: dataType
                });
                navigator.msSaveOrOpenBlob(blob, filename);
            } else {
                // Create a link to the file
                downloadLink.href = 'data:' + dataType + ', ' + tableHTML;

                // Setting the file name
                downloadLink.download = filename;

                //triggering the function
                downloadLink.click();
            }
        }
    });
});