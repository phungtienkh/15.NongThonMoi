using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class NoiDungTieuChi
    {
        public virtual Guid Id { get; set; }
        public virtual string Name { get; set; }
        public virtual TieuChi TieuChi { get; set; }
        public virtual int? STT { get; set; }
        public virtual string ChiTieuChung { get; set; }
        public virtual string ChiTieuTheoVung { get; set; }
        public virtual string MoTa { get; set; }
        public virtual string SoLieu { get; set; }
        public virtual int? GCRecord { get; set; }
    }
}
