define(['app/app', 'app/components/CanCuPhapLy/CanCuPhapLyService', 'app/directives/ckeditorDirectives'], function (app) {
    "use strict";

    app.controller('CanCuPhapLyController', function ($scope, $modal, $rootScope, $state, $stateParams, CanCuPhapLyService) {
        $scope.Obj = {};
        $scope.HaveFile = false;
        $scope.IsAdmin = $rootScope.session.WebGroupId == MANAGER.WEBGROUP_ADMIN;
        $scope.GetList = function () {
            $scope.GridCanCuPhapLuatData = {
                type: "odata",
                transport: {
                    read: function (options) {
                        return CanCuPhapLyService.GetAll().then(res => {
                            options.success(res.data);
                            //$scope.$apply();
                        })
                    }
                },
                schema: {
                    data: function (data) {
                        return data;
                    },
                    total: function (data) {
                        return data['odata.count'];
                    },
                },
                pageSize: 20,
            }
            //$scope.GridCanCuPhapLuatOptions = null;
            if ($scope.IsAdmin)
                $scope.GridCanCuPhapLuatOptions = {
                    sortable: true,
                    pageable: true,
                    selectable: true,
                    columns: [{
                        width: "",
                        title: "",
                        template: "<div style='text-align:center; width:auto; display:inline-block; cursor: pointer' ng-click='Edit(dataItem)'>{{dataItem.NoiDung}}</div>"
                    }, {
                        width: "130px",
                        title: "",
                        template: `<div style="text-align:center; width: auto; display: inline-block">
                                    <button style="color: black" class="btn btn-label btn-warning" ng-show="IsAdmin" ng-click="Edit(dataItem)">
                                        <i class="btn-label glyphicon glyphicon-edit"></i>
                                        <span>Chỉnh sửa</span>
                                    </button>
                                </div>`
                    }, {
                        width: "90px",
                        title: "",
                        template: `<div style="text-align:center; width: auto; display: inline-block">
                                    <button class="btn btn-label btn-danger" ng-click="Delete(dataItem)" ng-show="IsAdmin">
                                        <i class="btn-label glyphicon glyphicon-remove"></i>
                                        <span>Xóa</span>
                                    </button>
                                </div>`
                    }, {
                        width: "120px",
                        title: "",
                        template: `<div style="text-align:center; width: auto; display: inline-block">
                                    <button class="btn btn-label btn-primary" ng-click="ShowFile(dataItem.File)" ng-disabled="dataItem.File == null || dataItem.File == undefined">
                                        <i class="btn-label glyphicon glyphicon-eye-open"></i>
                                        <span>Xem File</span>
                                    </button>
                                </div>`
                    }, {
                        width: "120px",
                        title: "",
                        template: ` <a class="btn btn-label btn-primary"  ng-href="{{dataItem.File.UrlFile.replace('~', '')}}" target="_blank" download  ng-disabled="dataItem.File == null || dataItem.File == undefined">
                                    <i class="btn-label glyphicon glyphicon-download-alt"></i>
                                    <span>Tải File</span> 
                                </a>`
                    },
                    ]
                }
            else
                $scope.GridCanCuPhapLuatOptions = {
                    sortable: true,
                    pageable: true,
                    selectable: true,
                    columns: [{
                        width: "",
                        title: "",
                        template: "<div style='text-align:center; width:auto; display:inline-block; cursor: pointer' ng-click='Edit(dataItem)'>{{dataItem.NoiDung}}</div>"
                    }, {
                        width: "120px",
                        title: "",
                        template: `<div style="text-align:center; width: auto; display: inline-block">
                                    <button class="btn btn-label btn-primary" ng-click="ShowFile(dataItem.File)" ng-disabled="dataItem.File == null || dataItem.File == undefined">
                                        <i class="btn-label glyphicon glyphicon-eye-open"></i>
                                        <span>Xem File</span>
                                    </button>
                                </div>`
                    }, {
                        width: "120px",
                        title: "",
                        template: ` <a class="btn btn-label btn-primary"  ng-href="{{dataItem.File.UrlFile.replace('~', '')}}" target="_blank" download  ng-disabled="dataItem.File == null || dataItem.File == undefined">
                                    <i class="btn-label glyphicon glyphicon-download-alt"></i>
                                    <span>Tải File</span> 
                                </a>`
                    },
                    ]
                }
        }

        $('#themFile').fileupload({
            url: '',
            autoUpload: true,
            singleFileUploads: true,
            disableImageResize: false,
            uploadTemplateId: null,
            downloadTemplateId: null,
            add: function (e, data) {
                $scope.File = data;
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

                if (data.files.length > 0) {
                    $scope.HaveFile = true;
                    $scope.fileShow = "Tên file: " + $scope.File.files[0].name + ", Dung lượng: " + formatNumber($scope.File.files[0].size) + " kb";
                    $scope.$apply();
                }
            },
            done: function (e, data) {
                if (data.result != null) {

                    $scope.Obj.FileId = JSON.parse(data.result).Id;
                    CanCuPhapLyService.SaveOrUpdate($scope.Obj).then(res => {
                        $scope.Obj = {};
                        $scope.GetList();
                        Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                        $scope.waitSave = false;
                    })
                    //Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                }
                else {
                    //$scope.boTieuChi.FileUploadXaPhuong = data.result;
                    Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                    $scope.waitSave = false;
                }
                $scope.$apply();
            }
        });

        $scope.Save = function (Id) {
            $scope.waitSave = true;
            $scope.Obj.Id = Id;
            $scope.HaveFile = false;
            if ($scope.File != undefined) {
                if ($scope.File.files.length > 0)
                    $scope.File.submit();
            }
            else {
                CanCuPhapLyService.SaveOrUpdate($scope.Obj).then(res => {
                    $scope.Obj = {};
                    $scope.GetList();
                    Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true);
                    $scope.waitSave = false;
                })
            }
        }
        $scope.GetList();
        $scope.ShowFile = function (File) {
            var filecp = angular.copy(File);
            if (File.DuoiFile == ".jpg" || File.DuoiFile == ".png" || File.DuoiFile == ".jpge" || File.DuoiFile == ".gif")
                window.open(filecp.UrlFile.replace("~", ""), "_blank");
            else
                window.open("//docs.google.com/gview?url=" + MANAGER.HOST_NAME + filecp.UrlFile.replace("~", "") + "&embedded=true", "_blank");
        }
        $scope.Edit = function (item) {
            $scope.Obj = angular.copy(item);
            if ($scope.Obj.File != undefined) {
                $scope.HaveFile = true;
                $scope.fileShow = "Tên file: " + $scope.Obj.File.FileName + $scope.Obj.File.DuoiFile + ", Dung lượng: " + formatNumber($scope.Obj.File.SizeFile) + "kb.";
            } else {
                $scope.HaveFile = false;
                $scope.fileShow = "";
            }
        }
        $scope.Delete = function (obj) {
            if (confirm("Bạn có chắc chắn muốn xóa không?")) {
                $scope.Obj = {};
                $scope.HaveFile = false;
                $scope.fileShow = "";
                CanCuPhapLyService.Delete(obj).then(res => {
                    res == 1 ? (Notify('Thành công!', 'top-right', '3000', 'success', 'fa-check', true), $scope.GetList()) : Notify('Thất bại!', 'top-right', '3000', 'custom', 'fa-warning', true);
                })
            }
        }

        function formatNumber (num) {
            if (num != undefined) {
                if (isNaN(num * 1) == true)
                    return num.replace(/\.|\,/g, "").replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
                return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
            }
        }
    });

});