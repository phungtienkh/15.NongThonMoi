using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class DanhGia
    {
        public virtual Guid Id { get; set; }
        public virtual WebUser WebUser { get; set; }
        public virtual KyDanhGia KyDanhGia { get; set; }
        public virtual DateTime? NgayXaPhuongDanhGia { get; set; }
        public virtual DateTime? NgayHuyenDanhGia { get; set; }
        public virtual bool? XaPhuongDaDanhGia { get; set; }
        public virtual bool? HuyenDaDanhGia { get; set; }
        public virtual FileUploadDanhGia FileUploadXaPhuong { get; set; }
        public virtual FileUploadDanhGia FileUploadHuyen { get; set; }
        public virtual BoTieuChi BoTieuChi { get; set; }
    }
}
