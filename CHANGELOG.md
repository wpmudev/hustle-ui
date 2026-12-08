# Change Log

All notable changes to this project will be documented in this file. See [Conventional Commits](https://conventionalcommits.org/) for commit guidelines.

## [2.2.1](https://github.com/wpmudev/hustle-ui/compare/v2.2.0...v2.2.1) (2026-12-08)
#### 🐛 Bugs
- **fix(select2):** Keep Mailchimp dropdown options aligned with their select inside scrolled popup and custom dropdown parents after HUS-1732.

## [2.2.0](https://github.com/wpmudev/hustle-ui/compare/v2.1.9...v2.2.0) (2026-12-07)
#### 🐛 Bugs
- **fix(select2):** Prevent stored XSS via `data-dropdown-parent` (HUS-1732). Scope `HUI.select2( scope, dropdownParent )` to the given module container and pass the dropdown parent explicitly. Ignore dropdown parents from data attributes and only accept jQuery objects or DOM elements, falling back to `document.body` for other values. Calls without a scope are now a no-op.

## [2.1.9](https://github.com/wpmudev/hustle-ui/compare/v2.1.8...v2.1.9) (2026-03-16)
#### 🐛 Bugs
- `popup`
  - **fix(focus): fix focus trap issue with html elements. [#102](https://github.com/wpmudev/hustle-ui/pull/102) ([@creadordev](https://github.com/creadordev))

## [2.1.8](https://github.com/wpmudev/hustle-ui/compare/v2.1.7...v2.1.8) (2026-01-15)
#### 🐛 Bugs
- `select2`
    - **fix(select2):** HUI select2 conflict fix. [#100](https://github.com/wpmudev/hustle-ui/pull/100) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.7](https://github.com/wpmudev/hustle-ui/compare/v2.1.6...v2.1.7) (2025-21-07)
#### 🚀 Improvements
- `popup`
  - **new(popup):** conversion tracking not working on click of button inside. [#98](https://github.com/wpmudev/hustle-ui/pull/98) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.6](https://github.com/wpmudev/hustle-ui/compare/v2.1.5...v2.1.6) (2024-16-01)
#### 🐛 Bug Fixes
- `popup`
  - **fix(popup):** popup scroll not working outside of content. [#96](https://github.com/wpmudev/hustle-ui/pull/96) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.5](https://github.com/wpmudev/hustle-ui/compare/v2.1.4...v2.1.5) (2023-18-10)
#### 🚀 Improvements
- `icon`
  - **new(icon):** icon updated. [#94](https://github.com/wpmudev/hustle-ui/pull/94) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.4](https://github.com/wpmudev/hustle-ui/compare/v2.1.3...v2.1.4) (2023-16-06)
#### 🐛 Bug Fixes
- `validation`
  - **fix(validation):** Escaped js from validation messages. [#91](https://github.com/wpmudev/hustle-ui/pull/91) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.3](https://github.com/wpmudev/hustle-ui/compare/v2.1.2...v2.1.3) (2023-13-06)
#### 🐛 Bug Fixes
- `dialog`
  - **fix(dialog):** Unnecessary scrollbar and outline appears in slide in and popup. [#87](https://github.com/wpmudev/hustle-ui/pull/87) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.2](https://github.com/wpmudev/hustle-ui/compare/v2.1.1...v2.1.2) (2023-09-06)
#### 🐛 Bug Fixes
- `slide in`
  - **fix(slide in):** Close button not working in safari mobile view. [#85](https://github.com/wpmudev/hustle-ui/pull/85) ([@creadordev](https://github.com/creadordev))

#### Committers: 2
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))
- Govind ([@emgk](https://github.com/emgk))

## [2.1.1](https://github.com/wpmudev/hustle-ui/compare/v2.1.0...v2.1.1) (2023-04-04)

#### ♿️ Accessibility
- `opt-ins`, `slide-ins`
  - **fix:** Remove focus from containers for better accessibility. [#84](https://github.com/wpmudev/hustle-ui/pull/84) ([HUS-306](https://incsub.atlassian.net/browse/HUS-306)) ([@creadordev](https://github.com/creadordev))

#### Committers: 2
- Leighton Sapir ([@iamleigh](https://github.com/iamleigh))
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.1.0](https://github.com/wpmudev/hustle-ui/compare/v2.0.20...v2.1.0) (2023-28-03)

#### 🚀 Improvements
- `global`
  - **fix:** Migrate from Gulp v3 to v4. [#76](https://github.com/wpmudev/hustle-ui/pull/76) ([HUS-453](https://incsub.atlassian.net/browse/HUS-453)) ([@creadordev](https://github.com/creadordev))
- `opt-ins`, `slide-ins`
  - **fix:** Added keyboard accessibility. [#77](https://github.com/wpmudev/hustle-ui/pull/77) ([HUS-306](https://incsub.atlassian.net/browse/HUS-306)) ([@creadordev](https://github.com/creadordev))

#### 🐛 Bug Fixes
- `global`
  - **fix(global):** Slide-in showing Vertical scroll bar both in preview and front end. [#81](https://github.com/wpmudev/hustle-ui/pull/81) ([HUS-1266](https://incsub.atlassian.net/browse/HUS-1266)) ([@creadordev](https://github.com/creadordev))

#### Committers: 2
- Leighton Sapir ([@iamleigh](https://github.com/iamleigh))
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.0.20](https://github.com/wpmudev/hustle-ui/compare/v2.0.19...v2.0.20) (2022-21-12)

#### 🐛 Bug Fixes
- `slide-ins`
  - **fix(container):** Slide-in showing Vertical scroll bar both in preview and front end. [#80](https://github.com/wpmudev/hustle-ui/pull/80) ([HUS-1262](https://incsub.atlassian.net/browse/HUS-1262)) ([@creadordev](https://github.com/creadordev))

#### Committers: 2
- Leighton Sapir ([@iamleigh](https://github.com/iamleigh))
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.0.19](https://github.com/wpmudev/hustle-ui/compare/v2.0.18...v2.0.19) (2022-18-12)

#### 🐛 Bug Fixes
- `opt-ins`, `slide-ins`, `embeds`
  - **fix(timepicker):** Element breaks when using third-party plugins. [#78](https://github.com/wpmudev/hustle-ui/pull/78) ([HUS-1250](https://incsub.atlassian.net/browse/HUS-1250)) ([@creadordev](https://github.com/creadordev))
- `embeds`
  - **fix(timepicker):** Element dropdown goes out of place. [#79](https://github.com/wpmudev/hustle-ui/pull/79) ([HUS-1262](https://incsub.atlassian.net/browse/HUS-1262)) ([@creadordev](https://github.com/creadordev))

#### Committers: 2
- Leighton Sapir ([@iamleigh](https://github.com/iamleigh))
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.0.18](https://github.com/wpmudev/hustle-ui/compare/v2.0.17...v2.0.18) (2022-05-12)

#### 🚀 Improvements
- `opt-ins`, `slide-ins`
  - **fix(close):** Remove unused styles for close icon. [#74](https://github.com/wpmudev/hustle-ui/pull/74) ([HUS-230](https://incsub.atlassian.net/browse/HUS-230)) ([@creadordev](https://github.com/creadordev))

#### Committers: 2
- Leighton Sapir ([@iamleigh](https://github.com/iamleigh))
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.0.17](https://github.com/wpmudev/hustle-ui/compare/v2.0.16...v2.0.17) (2022-11-10)

#### 🚀 Improvements
- `opt-ins`
  - **fix(timepicker):** Field only works in one module when multiple exists in the same page. [#75](https://github.com/wpmudev/hustle-ui/pull/75) ([HUS-1213](https://incsub.atlassian.net/browse/HUS-1213)) ([@creadordev](https://github.com/creadordev))

#### Committers: 1
- Pawan Kumar ([@creador-dev](https://github.com/creador-dev))

## [2.0.16](https://github.com/wpmudev/hustle-ui/compare/v2.0.15...v2.0.16) (2022-09-28)

#### 🚀 Improvements
- `opt-ins`
  - **aria(global):** RTL support for elements. [#72](https://github.com/wpmudev/hustle-ui/pull/72) ([HUS-791](https://incsub.atlassian.net/browse/HUS-791)) ([@ioannup](https://github.com/ioannup))

#### Committers: 1
- Ivan Svyrskyi ([@ioannup](https://github.com/ioannup))

## [2.0.15](https://github.com/wpmudev/hustle-ui/compare/v2.0.14...v2.0.15) (2022-07-07)

#### 🚀 Improvements
- `opt-ins`
  - **fix(date-picker):** Allow years and months selection. [#71](https://github.com/wpmudev/hustle-ui/pull/71) ([HUS-941](https://incsub.atlassian.net/browse/HUS-941)) ([@ioannup](https://github.com/ioannup))

#### 🏠 Internal
- Reorganize CHANGELOG file. ([@iamleigh](https://github.com/iamleigh))

#### Committers: 2
- Leighton Sapir ([@iamleigh](https://github.com/iamleigh))
- Ivan Svyrskyi ([@ioannup](https://github.com/ioannup))
