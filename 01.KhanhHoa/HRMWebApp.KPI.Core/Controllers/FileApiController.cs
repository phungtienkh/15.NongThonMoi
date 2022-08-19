using HRMWebApp.KPI.DB;
using HRMWebApp.KPI.DB.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Web.Http;

namespace HRMWebApp.KPI.Core.Controllers
{
    public class FileApiController : ApiController
    {
        private static FileApiController instance;

        public static FileApiController Instance
        {
            get { if (instance == null) instance = new FileApiController(); return FileApiController.instance; }
            private set { FileApiController.instance = value; }
        }
        public void SaveFileToDB(string UrlFile, Guid fileId, string fileNameWithoutExtension, string extension, int ContentLength)
        {
            FileUploadDanhGia obj = new FileUploadDanhGia();
            obj.Id = fileId;
            obj.NgayUpload = DateTime.Now;
            obj.SizeFile = ContentLength;
            obj.UrlFile = UrlFile;
            obj.FileName = fileNameWithoutExtension;
            obj.DuoiFile = extension;

            SessionManager.DoWork(session =>
            {
                session.Save(obj);
            });
        }
    }
}
