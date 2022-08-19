using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class KyDanhGiaDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public DateTime? TuNgay { get; set; }
        public DateTime? DenNgay { get; set; }
        public int? Nam { get; set; }
        public DateTime? NgayKhoaXa { get; set; }
    }
}
