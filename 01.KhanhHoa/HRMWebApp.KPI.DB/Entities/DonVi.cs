using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class DonVi
    {
        public virtual Guid Id { get; set; }
        public virtual string TenDonVi { get; set; }
        public virtual DonVi Parent { get; set; }
        public virtual int? GCRecord { get; set; }
    }
}
