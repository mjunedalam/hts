import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { RevealDirective } from '../../shared/directives/reveal.directive';

export interface IndustrySolution {
  id: string;
  icon: string;
  name: string;
  tagline: string;
  headline: string;
  body: string;
  capabilities: { icon: string; title: string; desc: string }[];
  metrics: { value: string; label: string }[];
  accentColor: string;
}

@Component({
  selector: 'hts-industry-solutions',
  standalone: true,
  imports: [MatTabsModule, MatIconModule, MatCardModule, MatChipsModule, RevealDirective],
  templateUrl: './industry-solutions.component.html',
  styleUrl: './industry-solutions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndustrySolutionsComponent {
  selectedIndex = signal(0);

  industries: IndustrySolution[] = [
    {
      id: 'healthcare',
      icon: 'local_hospital',
      name: 'Healthcare',
      tagline: 'Medical & Clinics',
      headline: 'Clinical Intelligence Without Compromising Sovereignty',
      body: 'Clinical environments operate under dual constraints: the absolute necessity of data accuracy and the strict governance of patient information. We engineer hospital management systems, clinical AI diagnostic support tools, and integrated patient data architectures that function within HIPAA-aligned frameworks — enabling faster decisions without compromising the integrity of the care record.',
      capabilities: [
        { icon: 'biotech', title: 'AI Diagnostic Support', desc: 'Computer vision pipelines for medical imaging analysis' },
        { icon: 'account_tree', title: 'Federated Data Architecture', desc: 'Multi-site patient data without centralization' },
        { icon: 'monitor_heart', title: 'Clinical IoT Monitoring', desc: 'Real-time patient vitals and device telemetry' },
        { icon: 'assignment', title: 'Hospital Management Systems', desc: 'End-to-end operational ERP for healthcare' },
      ],
      metrics: [
        { value: '41%', label: 'Avg. triage latency reduction' },
        { value: 'HIPAA', label: 'Aligned architecture' },
      ],
      accentColor: '#b8001f',
    },
    {
      id: 'manufacturing',
      icon: 'precision_manufacturing',
      name: 'Manufacturing',
      tagline: 'Industrial Systems',
      headline: 'Production Lines That Observe, Learn, and Self-Optimize',
      body: 'Manufacturing efficiency is no longer measured in output per shift — it is measured in the precision of your operational intelligence. We deploy edge-computing IoT networks, predictive maintenance models, and autonomous quality-control vision systems that enable production floors to self-optimize in real time, reducing variance, waste, and unplanned interruption.',
      capabilities: [
        { icon: 'sensors', title: 'Edge IoT Sensor Networks', desc: 'Real-time machine telemetry at the production floor' },
        { icon: 'build', title: 'Predictive Maintenance ML', desc: '72–120h advance failure detection' },
        { icon: 'visibility', title: 'Computer Vision QC', desc: 'Automated defect detection at line speed' },
        { icon: 'analytics', title: 'OEE Intelligence Dashboard', desc: 'Overall equipment effectiveness in real time' },
      ],
      metrics: [
        { value: '67%', label: 'Downtime reduction' },
        { value: '140+', label: 'Machine units deployed' },
      ],
      accentColor: '#0058a8',
    },
    {
      id: 'civil',
      icon: 'domain',
      name: 'Civil Engineering',
      tagline: 'Built Infrastructure',
      headline: 'Structural Intelligence for the Built Environment',
      body: 'Structural monitoring, smart building management, and construction project intelligence are operational capabilities, not future aspirations. We integrate sensor arrays into civil structures, delivering continuous structural health data, BIM-integrated analytics, and project lifecycle management platforms built for large-scale public and private infrastructure.',
      capabilities: [
        { icon: 'foundation', title: 'Structural Health Monitoring', desc: 'Continuous sensor-driven structural integrity data' },
        { icon: 'engineering', title: 'BIM-Integrated Analytics', desc: 'Digital twin aligned with live structural data' },
        { icon: 'construction', title: 'Project Intelligence Platform', desc: 'Cost, schedule, and risk visibility across lifecycle' },
        { icon: 'roofing', title: 'Smart Building Management', desc: 'HVAC, energy, and facilities automation' },
      ],
      metrics: [
        { value: '24/7', label: 'Structural monitoring' },
        { value: 'BIM', label: 'Integrated data layer' },
      ],
      accentColor: '#c8971e',
    },
    {
      id: 'supply-chain',
      icon: 'local_shipping',
      name: 'Supply Chain',
      tagline: 'Logistics & Flow',
      headline: 'End-to-End Visibility. Zero Latency Between Data and Decision.',
      body: 'Supply chains are epistemic systems — their performance is a direct function of what you know, when you know it, and how accurately you can act. We engineer end-to-end visibility architectures: real-time inventory intelligence, demand forecasting models, and autonomous logistics orchestration platforms that reduce holding costs and eliminate the latency between data and decision.',
      capabilities: [
        { icon: 'inventory_2', title: 'Real-Time Inventory Intelligence', desc: 'Live stock position across all nodes' },
        { icon: 'trending_up', title: 'Demand Forecasting Engine', desc: 'ML-driven demand signals from market data' },
        { icon: 'route', title: 'Autonomous Route Optimization', desc: 'Dynamic logistics orchestration layer' },
        { icon: 'qr_code_scanner', title: 'Asset Tracking & Traceability', desc: 'IoT-enabled chain of custody visibility' },
      ],
      metrics: [
        { value: '23%', label: 'Avg. inventory cost reduction' },
        { value: 'Real-time', label: 'End-to-end visibility' },
      ],
      accentColor: '#00695c',
    },
    {
      id: 'hospitality',
      icon: 'restaurant',
      name: 'Hospitality',
      tagline: 'Restaurants & Food Service',
      headline: 'Restaurant Operations at Institutional Efficiency',
      body: 'Restaurant operations are high-frequency, margin-sensitive environments where efficiency is the product. We develop integrated management systems spanning table management, kitchen orchestration, inventory automation, and customer intelligence — giving multi-location operators the operational clarity of a single unified command layer across every site.',
      capabilities: [
        { icon: 'table_restaurant', title: 'Unified Table & Flow Management', desc: 'Real-time seating, waitlist, and reservation intelligence' },
        { icon: 'kitchen', title: 'Kitchen Orchestration System', desc: 'Order sequencing and KDS integration' },
        { icon: 'inventory', title: 'Automated Inventory Control', desc: 'Par-level intelligence and supplier automation' },
        { icon: 'insights', title: 'Customer Intelligence Engine', desc: 'Behavioral analytics and loyalty optimization' },
      ],
      metrics: [
        { value: '31%', label: 'Table turn improvement' },
        { value: '18%', label: 'Food cost reduction' },
      ],
      accentColor: '#7b1fa2',
    },
    {
      id: 'retail',
      icon: 'storefront',
      name: 'Retail',
      tagline: 'Commerce Operations',
      headline: 'Unified Commerce Architecture Across Every Channel',
      body: 'Modern retail operates across a complex topology of physical stores, digital storefronts, and fulfillment networks. We engineer the unified commerce architectures that reconcile these layers — POS intelligence systems, AI-driven personalization engines, computer vision for loss prevention, and demand-responsive inventory platforms that treat every transaction as a signal worth learning from.',
      capabilities: [
        { icon: 'point_of_sale', title: 'Intelligent POS Architecture', desc: 'Unified transaction layer across all channels' },
        { icon: 'person_search', title: 'AI Personalization Engine', desc: 'Real-time behavioral recommendation system' },
        { icon: 'videocam', title: 'CV Loss Prevention', desc: 'Computer vision shrinkage detection' },
        { icon: 'sync', title: 'Omnichannel Inventory Sync', desc: 'Real-time stock reconciliation across nodes' },
      ],
      metrics: [
        { value: '22%', label: 'Conversion rate improvement' },
        { value: '40%', label: 'Shrinkage reduction via CV' },
      ],
      accentColor: '#e65100',
    },
    {
      id: 'education',
      icon: 'school',
      name: 'Education',
      tagline: 'Learning Platforms',
      headline: 'Adaptive Intelligence for the Modern Educational Institution',
      body: 'Educational institutions are becoming data-rich environments. Student performance analytics, institutional resource allocation, learning outcome modeling, and campus management all present opportunities for intelligent automation. We build adaptive learning platforms, institutional ERP systems, and AI-assisted pedagogy tools that respect student data privacy while delivering the operational intelligence administrators need.',
      capabilities: [
        { icon: 'auto_stories', title: 'Adaptive Learning Platform', desc: 'Personalized content delivery based on performance signals' },
        { icon: 'bar_chart', title: 'Student Analytics Engine', desc: 'Early-intervention alerts and outcome modeling' },
        { icon: 'business', title: 'Institutional ERP', desc: 'Finance, HR, and facilities in one governed system' },
        { icon: 'lock_person', title: 'FERPA-Aligned Architecture', desc: 'Student data governance from first principles' },
      ],
      metrics: [
        { value: '28%', label: 'Improvement in at-risk identification' },
        { value: 'FERPA', label: 'Compliant architecture' },
      ],
      accentColor: '#0277bd',
    },
  ];

  onTabChange(index: number): void {
    this.selectedIndex.set(index);
  }
}
