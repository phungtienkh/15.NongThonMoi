using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class TieuChiDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public Guid? NhomTieuChiId { get; set; }
        public NhomTieuChiDTO NhomTieuChi { get; set; }
        public int? STT { get; set; }
        public int? GCRecord { get; set; }
    }
}
