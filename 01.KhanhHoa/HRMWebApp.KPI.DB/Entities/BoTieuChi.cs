using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class BoTieuChi
    {
        public virtual Guid Id { get; set; }
        public virtual string Name { get; set; }
        public virtual int? GCRecord { get; set; }
        public virtual string NamApDung { get; set; }
        public virtual string WebUserRole { get; set; }
        public virtual IList<NhomTieuChi> NhomTieuChis { get; set; }
    }
}
