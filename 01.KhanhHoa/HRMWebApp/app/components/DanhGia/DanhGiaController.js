define(['app/app', 'app/components/DanhGia/DanhGiaService', 'app/components/WebUser/WebUserService', 'app/components/KyDanhGia/KyDanhGiaService'], function (app) {
    "use strict";

    app.controller('DanhGiaController', function (Upload, $scope, $modal, $rootScope, $state, $stateParams, DanhGiaService, WebUserService, KyDanhGiaService) {
        $scope.ToDay = moment(new Date()).format("YYYY-MM-DD");
        $scope.kyDanhGiaId = $stateParams.kyDanhGiaId != "" ? $stateParams.kyDanhGiaId : MANAGER.GUID_EMPTY;
        $scope.BoTieuChiId = $stateParams.BoTieuChiId != "" ? $stateParams.BoTieuChiId : MANAGER.GUID_EMPTY;
        if ($rootScope.session.WebGroupId == MANAGER.WEBGROUP_XAPHUONG)
            $scope.userId = $rootScope.session.UserId;
        else $scope.userId = $stateParams.userId != "" ? $stateParams.userId : MANAGER.GUID_EMPTY;

        WebUserService.GetUserById($scope.userId).then(res => {
            $scope.userDuocDanhGia = res.data;
        })

        KyDanhGiaService.GetKyDanhGiaById($scope.kyDanhGiaId).then(res => {
            $scope.kyDanhGia = res.data;
            $scope.kyDanhGia.NgayKhoaXa = moment($scope.kyDanhGia.NgayKhoaXa);
            $scope.checkLockXaPhuong = function () {
                //console.log($scope.kyDanhGia.NgayKhoaXa >= moment($scope.ToDay))
                if (moment($scope.kyDanhGia.NgayKhoaXa).isValid())
                    return $scope.kyDanhGia.NgayKhoaXa.isAfter($scope.ToDay);
                return true;
                //return $scope.kyDanhGia.NgayKhoaXa >= moment($scope.ToDay);
            }
        })

        DanhGiaService.GetDanhMucDanhGia().then(res => {
            $scope.danhMucDanhGia = res.data;
        })

        $scope.getDanhMucDanhGiaName = function (id) {
            var filter = $scope.danhMucDanhGia.filter(q => q.Id == id);
            if (filter.length > 0)
                return filter[0].Name || '';
            return '';
        }

        $scope.GetDanhGia = function () {
            $scope.IsLoading = true;
            DanhGiaService.GetDanhGia($rootScope.session.UserId, $scope.userId, $scope.kyDanhGiaId, $scope.BoTieuChiId).then(function (res) {
                $scope.boTieuChi = res.data;
                setTimeout(function () {
                    style();
                }, 0)
                $scope.IsLoading = false;
            })
        }
        $scope.GetDanhGia();

        function style() {
            $scope.boTieuChi.NhomTieuChis.forEach(item => {
                item.TieuChis.forEach(item2 => {
                    $("#nd" + item2.STT).outerHeight($("#tc" + item2.STT).outerHeight())
                })
            })
        }

        $scope.Save = function (lock) {
            if ($scope.boTieuChi.IsHuyenDanhGia && $scope.boTieuChi.FileUploadHuyen == null || $scope.boTieuChi.IsXaPhuongDanhGia && $scope.boTieuChi.FileUploadXaPhuong == null)
                if (lock && !confirm("Bạn chưa bổ sung file đính kèm. Bạn không thể chỉnh sửa sau khi khóa. bạn vẫn muốn tiếp tục?"))
                    return;
            if (lock && !confirm("Bạn không thể chỉnh sửa sau khi khóa. bạn vẫn muốn tiếp tục?"))
                return;

            $scope.boTieuChi.UserId = $scope.userId;
            $scope.boTieuChi.KyDanhGiaId = $scope.kyDanhGiaId;
            if (lock == true) {
                $scope.boTieuChi.IsXaPhuongDaDanhGia = $scope.boTieuChi.IsXaPhuongDanhGia;
                $scope.boTieuChi.IsHuyenDaDanhGia = $scope.boTieuChi.IsHuyenDanhGia;
            }

            DanhGiaService.PostDanhGia($scope.boTieuChi).then(res => {
                if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $state.go($state.current, {}, { reload: true });
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            }, error => {
                Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }

        $scope.HuyKhoa = function () {
            if (!confirm("Bạn muốn mở khóa để cấp dưới đánh giá lại?"))
                return;

            if ($scope.boTieuChi.IsHuyenDanhGia) {
                $scope.boTieuChi.IsXaPhuongDaDanhGia = false;
            }

            DanhGiaService.PostHuyKhoa($scope.boTieuChi).then(res => {
                if (res.data == 1) {
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $state.go($state.current, {}, { reload: true });
                } else {
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
            }, error => {
                Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
            })
        }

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

        $('#themfileXaPhuong').fileupload({
            url: '',
            autoUpload: true,
            singleFileUploads: true,
            disableImageResize: false,
            uploadTemplateId: null,
            downloadTemplateId: null,
            add: function (e, data) {
                data.url = '/UploadFile/PostUploadFile';
                $.each(data.files, function (index, file) {
                    if (file['size'] && file['size'] > 3145728) {
                        if (file.error == null) file.error = [];
                        file.error.push('Dung lượng file quá lớn (tối đa 3MB)');
                        Notify('Thất bại! Dung lượng file quá lớn (tối đa 3MB)', 'top-right', '3000', 'custom', 'fa-warning', true);
                    }
                });

                //$.each(data.files, function (index, file) {
                //    $('#div_files').empty();
                //    var error = file.error != null ? file.error.join(', ') : '';
                //    file.context = $('<span>' + file.name + '</span><span style="color: red">' + error + '</span>')
                //        .appendTo('#div_files');
                //});
                data.files = data.files.filter(function (f) {
                    return f.error == null;
                });
                if (data.files.length > 0)
                    data.submit();
            },
            done: function (e, data) {
                if (data.result != null) {

                    $scope.boTieuChi.FileUploadXaPhuong = JSON.parse(data.result);
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                }
                else {
                    //$scope.boTieuChi.FileUploadXaPhuong = data.result;
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
                $scope.$apply();
            }
        });

        $('#themfileHuyen').fileupload({
            url: '',
            autoUpload: true,
            singleFileUploads: true,
            disableImageResize: false,
            uploadTemplateId: null,
            downloadTemplateId: null,
            add: function (e, data) {
                data.url = '/UploadFile/PostUploadFile';
                $.each(data.files, function (index, file) {
                    if (file['size'] && file['size'] > 3145728) {
                        if (file.error == null) file.error = [];
                        file.error.push('Dung lượng file quá lớn (tối đa 3MB)');
                    }
                });

                $.each(data.files, function (index, file) {
                    $('#div_files').empty();
                    var error = file.error != null ? file.error.join(', ') : '';
                    file.context = $('<span>' + file.name + '</span><span style="color: red">' + error + '</span>')
                        .appendTo('#div_files');
                });
                data.files = data.files.filter(function (f) {
                    return f.error == null;
                });
                if (data.files.length > 0)
                    data.submit();
            },
            done: function (e, data) {

                if (data.result != null) {

                    $scope.boTieuChi.FileUploadHuyen = JSON.parse(data.result);
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                }
                else {
                    //$scope.boTieuChi.FileUploadXaPhuong = data.result;
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                }
                $scope.$apply();
            }
        });

        $scope.ShowFile = function (File) {
            var filecp = angular.copy(File);
            if (File.DuoiFile == ".jpg" || File.DuoiFile == ".png" || File.DuoiFile == ".jpge"|| File.DuoiFile == ".gif")
                window.open(filecp.UrlFile.replace("~", ""), "_blank");
            else
                window.open("//docs.google.com/gview?url=" + MANAGER.HOST_NAME + filecp.UrlFile.replace("~", "") + "&embedded=true", "_blank");
        }
        $scope.DeleteFile = function (DanhGiaId) {
            if ($scope.boTieuChi.IsHuyenDanhGia) {
                DanhGiaService.XoaFileHuyen(DanhGiaId).then(res => {
                    if (res.data == true) {
                        $scope.boTieuChi.FileUploadHuyen = null;
                        Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    }
                })
            }

            if ($scope.boTieuChi.IsXaPhuongDanhGia) {
                DanhGiaService.XoaFileXaPhuong(DanhGiaId).then(res => {
                    if (res.data == true) {
                        $scope.boTieuChi.FileUploadXaPhuong = null;
                        Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    }
                })
            }
        }
    });

});