using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class NhomTieuChi
    {
        public virtual Guid Id { get; set; }
        public virtual string Name { get; set; }
        public virtual BoTieuChi BoTieuChi { get; set; }
        public virtual int? STT { get; set; }
        public virtual int? GCRecord { get; set; }
        public virtual IList<TieuChi> TieuChis { get; set; }
    }
}
