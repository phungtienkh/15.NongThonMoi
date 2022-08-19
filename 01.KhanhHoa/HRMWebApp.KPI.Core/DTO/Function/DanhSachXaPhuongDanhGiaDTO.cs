using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.Core.DTO
{
    public class DanhSachXaPhuongDanhGiaDTO
    {
        public Guid Id { get; set; }
        public string HoVaTen { get; set; }
        public Guid WebGroupId { get; set; }
        public string WebGroupName { get; set; }
        public DonViDTO DonVi { get; set; }
        public bool? XaDaKhoa { get; set; }
        public bool? HuyenDaKhoa { get; set; }
        public DateTime? NgayXaKhoa { get; set; } 
        public DateTime? NgayHuyenKhoa { get; set; } 
    }
}
