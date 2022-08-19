using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class TieuChi
    {
        public virtual Guid Id { get; set; }
        public virtual string Name { get; set; }
        public virtual NhomTieuChi NhomTieuChi { get; set; }
        public virtual int? STT { get; set; }
        public virtual int? GCRecord { get; set; }
        public virtual IList<NoiDungTieuChi> NoiDungTieuChis { get; set; }
    }
}
