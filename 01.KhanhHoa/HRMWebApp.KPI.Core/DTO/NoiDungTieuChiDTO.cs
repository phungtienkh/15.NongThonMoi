using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class NoiDungTieuChiDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public Guid? TieuChiId { get; set; }
        public TieuChiDTO TieuChi { get; set; }
        public int? STT { get; set; }
        public string ChiTieuChung { get; set; }
        public string ChiTieuTheoVung { get; set; }
        public string MoTa { get; set; }
        public string SoLieu { get; set; }
        public int? GCRecord { get; set; }
    }
}
