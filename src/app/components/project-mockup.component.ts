import { Component, input } from '@angular/core';

@Component({
  selector: 'app-project-mockup',
  template: `
    <div class="mockup-frame" [class]="'mockup-' + variant()" aria-hidden="true">
      <div class="mockup-chrome">
        <div class="mockup-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div class="mockup-url">{{ urlLabel() }}</div>
      </div>

      @switch (variant()) {
        @case ('parking') {
          <div class="mockup-body parking-ui">
            <div class="ui-topbar">
              <div class="ui-brand">
                <span class="ui-dot green"></span>
                <span>ParkFlow Ops</span>
              </div>
              <span class="ui-chip green">Live API</span>
            </div>

            <div class="ui-kpis">
              <div class="ui-kpi">
                <small>Available Slots</small>
                <strong>24 / 40</strong>
              </div>
              <div class="ui-kpi">
                <small>Active Sessions</small>
                <strong>16</strong>
              </div>
              <div class="ui-kpi">
                <small>Validation</small>
                <strong>Active</strong>
              </div>
            </div>

            <div class="slot-grid">
              <div class="slot free">A1</div>
              <div class="slot busy">A2</div>
              <div class="slot free">A3</div>
              <div class="slot busy">A4</div>
              <div class="slot free">B1</div>
              <div class="slot free">B2</div>
              <div class="slot busy">B3</div>
              <div class="slot free">B4</div>
            </div>

            <div class="ui-log">
              <div class="ui-log-row">
                <span class="plate">TN 09 AB 4821</span>
                <span class="meta">Slot A2 · Checked in</span>
                <span class="status-tag in">IN</span>
              </div>
              <div class="ui-log-row">
                <span class="plate">TN 37 CX 1904</span>
                <span class="meta">2h 15m · Fee calculated</span>
                <span class="status-tag out">OUT</span>
              </div>
            </div>
          </div>
        }

        @case ('flex') {
          <div class="mockup-body flex-ui">
            <div class="ui-topbar">
              <div class="ui-brand">
                <span class="ui-dot violet"></span>
                <span>PR Digital &amp; Flex</span>
              </div>
              <div class="ui-lang-switch">
                <span class="active">EN</span>
                <span>தமிழ்</span>
              </div>
            </div>

            <div class="store-hero">
              <div class="store-hero-text">
                <small>CUSTOM PRINT STUDIO</small>
                <strong>Flex, Wedding Cards &amp; Custom Designs</strong>
                <span class="store-cta">Request custom quote</span>
              </div>
              <div class="store-hero-art">
                <span class="swatch s1"></span>
                <span class="swatch s2"></span>
                <span class="swatch s3"></span>
              </div>
            </div>

            <div class="store-grid">
              <div class="product-tile">
                <div class="tile-thumb t1"></div>
                <div class="tile-lines">
                  <span>Flex Banners</span>
                  <small>Custom sizes</small>
                </div>
              </div>
              <div class="product-tile">
                <div class="tile-thumb t2"></div>
                <div class="tile-lines">
                  <span>Wedding Cards</span>
                  <small>Premium print</small>
                </div>
              </div>
              <div class="product-tile">
                <div class="tile-thumb t3"></div>
                <div class="tile-lines">
                  <span>Event Boards</span>
                  <small>Fast turnaround</small>
                </div>
              </div>
            </div>
          </div>
        }

        @case ('crm') {
          <div class="mockup-body crm-ui">
            <div class="crm-layout">
              <div class="crm-sidebar">
                <div class="crm-logo">
                  <span class="ui-dot blue"></span>
                  <span>MyCare</span>
                </div>
                <div class="crm-nav active">Overview</div>
                <div class="crm-nav">Participants</div>
                <div class="crm-nav">Shifts</div>
                <div class="crm-nav">DocuCare</div>
                <div class="crm-nav">Compliance</div>
              </div>

              <div class="crm-main">
                <div class="crm-header">
                  <strong>Workspace Overview</strong>
                  <span class="ui-chip blue">NDIS Ready</span>
                </div>

                <div class="crm-cards">
                  <div class="crm-card">
                    <small>Active Plans</small>
                    <strong>Participants</strong>
                  </div>
                  <div class="crm-card">
                    <small>E-Signatures</small>
                    <strong>Audit Trails</strong>
                  </div>
                </div>

                <div class="crm-timeline">
                  <div class="timeline-row">
                    <span class="dot"></span>
                    <div class="row-copy">
                      <strong>Participant Onboarding</strong>
                      <small>Goals, care notes &amp; consent verified</small>
                    </div>
                  </div>
                  <div class="timeline-row">
                    <span class="dot blue"></span>
                    <div class="row-copy">
                      <strong>Support-Worker Shift</strong>
                      <small>GPS attendance &amp; calendar synced</small>
                    </div>
                  </div>
                  <div class="timeline-row">
                    <span class="dot green"></span>
                    <div class="row-copy">
                      <strong>DocuCare Agreement</strong>
                      <small>Signed template archived cleanly</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
      }
    </div>
  `,
})
export class ProjectMockupComponent {
  readonly variant = input.required<'parking' | 'flex' | 'crm'>();
  readonly urlLabel = input.required<string>();
}
