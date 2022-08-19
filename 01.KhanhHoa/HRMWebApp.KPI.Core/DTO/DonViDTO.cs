using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class DonViDTO
    {
        public Guid Id { get; set; }
        public string TenDonVi { get; set; }
        public Guid? ParentId { get; set; }
        public DonViDTO Parent{ get; set; }
    }
}
