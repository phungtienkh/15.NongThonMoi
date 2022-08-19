using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class NhomTieuChiDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public Guid? BoTieuChiId { get; set; }
        public BoTieuChiDTO BoTieuChi { get; set; }
        public int? STT { get; set; }
        public int? GCRecord { get; set; }
    }
}
