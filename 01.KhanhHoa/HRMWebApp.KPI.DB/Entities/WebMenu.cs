using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HRMWebApp.KPI.DB.Entities
{
    public class WebMenu
    {
        public virtual Guid Id { get; set; }
        public virtual string Name { get; set; }
        public virtual string Url { get; set; }
        public virtual WebMenu Parent { get; set; }
        public virtual IList<WebGroup> WebGroups { get; set; }
        public virtual int? Index { get; set; }
        public virtual int? Local_idx { get; set; }
        public virtual bool? Hidden { get; set; }
    }
}
