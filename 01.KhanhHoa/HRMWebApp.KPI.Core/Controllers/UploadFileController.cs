using HRMWebApp.KPI.DB;
using HRMWebApp.KPI.DB.Entities;
using Newtonsoft.Json;
using NHibernate.Linq;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;

namespace HRMWebApp.KPI.Core.Controllers
{
    public class UploadFileController : Controller
    {

        public int a()
        {
            return 0;
        }
        public ActionResult PostUploadFile(IEnumerable<HttpPostedFileBase> files)//IEnumerable<HttpPostedFileBase> file
         {
            FileUploadDanhGia result = new FileUploadDanhGia();
            try
            {
                // The Name of the Upload component is "files"
                if (files != null)
                {
                    var now = DateTime.Now;
                    string filePath = "~/" + "Files/" + now.Year;
                    if (!System.IO.Directory.Exists(Server.MapPath(filePath)))
                        System.IO.Directory.CreateDirectory(Server.MapPath(filePath));

                    foreach (var file in files)
                    {
                        // Some browsers send file names with full path. This needs to be stripped.
                        var fileNameWithoutExtension = System.IO.Path.GetFileNameWithoutExtension(file.FileName);
                        var extension = System.IO.Path.GetExtension(file.FileName);
                        var fileId = Guid.NewGuid();
                        var actualFileName = string.Format("{0}{1}", fileId, extension);
                        var physicalPath = System.IO.Path.Combine(Server.MapPath(filePath), actualFileName);

                        //Remove readonly attribute if file exists.
                        if (System.IO.File.Exists(physicalPath))
                        {
                            try
                            {
                                System.IO.FileInfo fileInfo = new System.IO.FileInfo(physicalPath);
                                fileInfo.IsReadOnly = false;
                            }
                            catch { }
                        }

                        file.SaveAs(physicalPath); //lưu file vào server

                        //insert vào db
                        result = SaveFileToDB(filePath + "/" + actualFileName, fileId, fileNameWithoutExtension, extension, file.ContentLength);
                    }
                }
            }
            catch (Exception e)
            {
                return null;
            }

            // Return an empty string to signify success
             return Content(JsonConvert.SerializeObject(result));
        }

        public FileUploadDanhGia SaveFileToDB(string UrlFile, Guid fileId, string fileNameWithoutExtension, string extension, int ContentLength)
        {
            FileUploadDanhGia obj = new FileUploadDanhGia();
            obj.Id = fileId;
            obj.NgayUpload = DateTime.Now;
            obj.SizeFile = ContentLength;
            obj.UrlFile = UrlFile;
            obj.FileName = fileNameWithoutExtension;
            obj.DuoiFile = extension;
            try
            {

                SessionManager.DoWork(Session =>
                {
                    Session.Save(obj);
                });
                return obj;
            }
            catch
            {
                return null;
            }
        }
    }
}
