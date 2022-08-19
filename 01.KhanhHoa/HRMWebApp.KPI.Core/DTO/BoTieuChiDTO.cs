using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class BoTieuChiDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public int? GCRecord { get; set; }
        public string NamApDung { get; set; }
        public string WebUserRole { get; set; }
    }
}
