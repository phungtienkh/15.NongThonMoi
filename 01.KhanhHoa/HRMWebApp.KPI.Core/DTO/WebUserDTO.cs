using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using HRMWebApp.KPI.DB.Entities;

namespace HRMWebApp.KPI.Core.DTO
{
    public class WebUserDTO
    {
        public Guid Id { get; set; }
        public string UserName { get; set; }
        public string Password { get; set; }
        public string HoVaTen { get; set; }
        public bool? HoatDong { get; set; }
        public Guid WebGroupId { get; set; }
        public string WebGroupName { get; set; }
        public string Email { get; set; }
        public DonViDTO DonVi { get; set; }
        public int? GCRecord { get; set; }
    }
}
