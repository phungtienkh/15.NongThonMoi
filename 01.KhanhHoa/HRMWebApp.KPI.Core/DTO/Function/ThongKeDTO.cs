using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.Core.DTO
{
    public class ThongKeDTO
    {
        public List<string> XaPhuong { get; set; }
        public List<ThongKeBodyDTO> Body { get; set; }
        public List<ThongKeBody2DTO> Body2 { get; set; }
        public List<ThongKeFooterDTO> Footer { get; set; }
    }

    public class ThongKeBodyDTO
    {
        public int STT { get; set; }
        public string TenNhomTieuChi { get; set; }
        public Guid? TieuChiId { get; set; }
        public string TenTieuChi { get; set; }
        public string NoiDungTieuChi { get; set; }
        public string ChiTieuTheoVung { get; set; }
        public bool? IsBold { get; set; }
        public List<string> ChiTieuXaPhuong { get; set; }
    }

    public class ThongKeBody2DTO
    {
        public string Name { get; set; }
        public List<string> ChiTieuXaPhuong { get; set; }
    }

    public class ThongKeFooterDTO
    {
        public string Column1 { get; set; }
        public string Column2 { get; set; }
    }

    public class ThongKeTongHopChungDTO
    {
        public string Name { get; set; }
        public int? Min { get; set; }
        public int? Max { get; set; }
    }
}
