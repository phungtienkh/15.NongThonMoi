using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class DanhGiaChiTiet
    {
        public virtual Guid Id { get; set; }
        public virtual DanhGia DanhGia { get; set; }
        public virtual NoiDungTieuChi NoiDungTieuChi { get; set; }
        public virtual DanhMucDanhGia XaPhuongDanhGia { get; set; }
        public virtual DanhMucDanhGia HuyenDanhGia { get; set; }
        public virtual string SoLieu { get; set; }
        public virtual string HuyenGhiChu { get; set; }
    }
}
