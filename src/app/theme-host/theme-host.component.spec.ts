import { Component } from '@angular/core'
import { ComponentFixture, TestBed } from '@angular/core/testing'
import { InitService } from '../services/init.service'
import { ThemeHostComponent } from './theme-host.component'
import { ActivatedRoute } from '@angular/router'

@Component({ selector: 'app-default-theme', template: '<div class="default-theme-stub"></div>' })
class DefaultThemeStubComponent {}

@Component({ selector: 'app-dpi-theme', template: '<div class="dpi-theme-stub"></div>' })
class DpiThemeStubComponent {}

@Component({ selector: 'app-partner-with-us', template: '<div class="partner-stub"></div>' })
class PartnerWithUsStubComponent {}

@Component({ selector: 'app-mybharat-theme', template: '<div class="mybharat-theme-stub"></div>' })
class MybharatThemeStubComponent {}

describe('ThemeHostComponent', () => {
  let fixture: ComponentFixture<ThemeHostComponent>

  const create = (themeConfig: any, page?: string): ThemeHostComponent => {
    const providers: any[] = [{ provide: InitService, useValue: { configDetails: themeConfig } }]
    if (page !== undefined) {
      providers.push({ provide: ActivatedRoute, useValue: { snapshot: { data: { page } } } })
    }
    TestBed.configureTestingModule({
      declarations: [
        ThemeHostComponent,
        DefaultThemeStubComponent,
        DpiThemeStubComponent,
        PartnerWithUsStubComponent,
        MybharatThemeStubComponent,
      ],
      providers,
    })
    fixture = TestBed.createComponent(ThemeHostComponent)
    fixture.detectChanges()
    return fixture.componentInstance
  }

  const rendersDefaultTheme = () =>
    fixture.nativeElement.querySelector('.default-theme-stub') !== null

  const rendersDpiTheme = () =>
    fixture.nativeElement.querySelector('.dpi-theme-stub') !== null

  const rendersMybharatTheme = () =>
    fixture.nativeElement.querySelector('.mybharat-theme-stub') !== null

  const rendersPartnerWithUs = () =>
    fixture.nativeElement.querySelector('.partner-stub') !== null

  describe('partner-with-us', () => {
    it('renders the standalone page for the default theme', () => {
      const component = create({ themeName: 'default' }, 'partner-with-us')

      expect(component.page).toBe('partner-with-us')
      expect(rendersPartnerWithUs()).toBe(true)
      expect(rendersDefaultTheme()).toBe(false)
    })

    it('leaves the page to the dpi theme, which keeps its header and footer', () => {
      create({ themeName: 'dpi' }, 'partner-with-us')

      expect(rendersDpiTheme()).toBe(true)
      expect(rendersPartnerWithUs()).toBe(false)
    })

    it('renders the default landing page for other route pages', () => {
      const component = create({ themeName: 'default' }, 'helpcenter')

      expect(component.page).toBe('helpcenter')
      expect(rendersDefaultTheme()).toBe(true)
      expect(rendersPartnerWithUs()).toBe(false)
    })

    it('has no page without a route', () => {
      expect(create({ themeName: 'default' }).page).toBe('')
    })
  })

  it('renders the dpi theme when the configuration names it', () => {
    const component = create({ themeName: 'dpi' })

    expect(component.themeName).toBe('dpi')
    expect(rendersDpiTheme()).toBe(true)
    expect(rendersDefaultTheme()).toBe(false)
  })

  it('renders only the mybharat theme when the configuration names it', () => {
    create({ themeName: 'mybharat' })

    expect(rendersMybharatTheme()).toBe(true)
    expect(rendersDefaultTheme()).toBe(false)
    expect(rendersDpiTheme()).toBe(false)
  })

  it('renders the mybharat theme named inside the theme block', () => {
    create({ theme: { themeName: 'mybharat' } })

    expect(rendersMybharatTheme()).toBe(true)
    expect(rendersDefaultTheme()).toBe(false)
  })

  it('prefers the root level theme name over the theme block', () => {
    create({ themeName: 'dpi', theme: { themeName: 'mybharat' } })

    expect(rendersDpiTheme()).toBe(true)
    expect(rendersMybharatTheme()).toBe(false)
  })

  it('falls back to the theme block when the root level theme name is empty', () => {
    const component = create({ themeName: '', theme: { themeName: 'mybharat' } })

    expect(component.themeName).toBe('mybharat')
    expect(rendersMybharatTheme()).toBe(true)
  })

  it('keeps the default theme when the theme block only names a colour class', () => {
    create({ theme: { themeName: 'theme-teal' } })

    expect(rendersDefaultTheme()).toBe(true)
  })

  it('stores the resolved configuration and renders the default theme by name', () => {
    const config = { themeName: 'default' }
    const component = create(config)

    expect(component.themeConfig).toBe(config)
    expect(component.themeName).toBe('default')
    expect(rendersDefaultTheme()).toBe(true)
  })

  it('falls back to the default theme when no theme is named', () => {
    const component = create({})

    expect(component.themeName).toBe('')
    expect(rendersDefaultTheme()).toBe(true)
  })

  it('falls back to the default theme for an unknown theme', () => {
    const component = create({ themeName: 'unknown' })

    expect(component.themeName).toBe('unknown')
    expect(rendersDefaultTheme()).toBe(true)
  })

  it('handles a missing configuration', () => {
    const component = create(undefined)

    expect(component.themeConfig).toBeNull()
    expect(rendersDefaultTheme()).toBe(true)
  })
})
