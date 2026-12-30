import { Component, OnInit, Optional } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { InitService } from '../services/init.service'
import { TenantConfig } from '../models/tenant.interface'

/**
 * Root component of the landing page routes. Reads the tenant configuration
 * loaded by InitService (APP_INITIALIZER) and renders the theme named by
 * `themeName`, or by `theme.themeName` when the configuration has no root level name.
 * A missing or unknown name renders the default theme.
 */
@Component({
  selector: 'app-theme-host',
  templateUrl: './theme-host.component.html',
})
export class ThemeHostComponent implements OnInit {
  /** Tenant configuration loaded by `InitService.init()`. */
  themeConfig: TenantConfig | null = null

  /** Theme name as received from the api. */
  themeName = ''

  /**
   * Route data `page` (e.g. 'partner-with-us'). The dpi theme renders it between its
   * header and footer; the default theme has no sub-pages, so it shows the page alone.
   */
  page = ''

  constructor(
    private readonly initService: InitService,
    @Optional() private readonly route?: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.themeConfig = this.initService.configDetails ?? null
    // First non-empty name wins: an empty root name still falls back to theme.themeName.
    const themeNames = [this.themeConfig?.themeName, this.themeConfig?.theme?.themeName]
    this.themeName = themeNames.find(name => !!name) ?? ''
      this.page = this.route?.snapshot?.data?.['page'] ?? ''
  }
}
