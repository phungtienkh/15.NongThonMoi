using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class FileUploadDanhGia
    {
        public virtual Guid Id { get; set; } 
        public virtual string FileName { get; set; } 
        public virtual string DuoiFile { get; set; } 
        public virtual DateTime? NgayUpload { get; set; } 
        public virtual int? SizeFile { get; set; } 
        public virtual string UrlFile { get; set; }
    } 
}
