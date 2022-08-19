using HRMWebApp.KPI.DB.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.Core.DTO
{
    public class FileUploadDanhGiaDTO
    {
        public FileUploadDanhGiaDTO()
        {
        }

        public FileUploadDanhGiaDTO(FileUploadDanhGia File)
        {
            this.Id = File.Id;
            this.FileName = File.FileName;
            this.DuoiFile = File.DuoiFile;
            this.NgayUpload = File.NgayUpload;
            this.SizeFile = File.SizeFile;
            this.UrlFile = File.UrlFile;
        }
        public Guid Id { get; set; }
        public string FileName { get; set; }
        public string DuoiFile { get; set; }
        public DateTime? NgayUpload { get; set; }
        public int? SizeFile { get; set; }
        public string UrlFile { get; set; }
    }
}
