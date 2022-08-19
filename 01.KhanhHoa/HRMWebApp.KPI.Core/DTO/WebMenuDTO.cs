using System;

namespace HRMWebApp.KPI.Core.DTO
{
    public class WebMenuDTO
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Url { get; set; }
        public Guid? ParentId { get; set; }
        public int? Index { get; set; }
        public int? Local_idx { get; set; }
        public bool @checked { get; set; }
    }
}
