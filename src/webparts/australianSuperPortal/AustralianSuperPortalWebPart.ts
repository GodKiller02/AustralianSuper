import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  IPropertyPaneConfiguration,
  PropertyPaneTextField,
  PropertyPaneToggle
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as strings from 'AustralianSuperPortalWebPartStrings';
import { App } from '../../App';
import { IAppProps } from '../../App';

export interface IAustralianSuperPortalWebPartProps {
  description: string;
  enableAnimations: boolean;
  apiEndpoint: string;
}

export default class AustralianSuperPortalWebPart extends BaseClientSideWebPart<IAustralianSuperPortalWebPartProps> {

  public render(): void {
    const element: React.ReactElement<IAppProps> = React.createElement(
      App,
      {
        description: this.properties.description,
        enableAnimations: this.properties.enableAnimations,
        apiEndpoint: this.properties.apiEndpoint,
        context: this.context,
        isDarkTheme: false,
        hasTeamsContext: !!this.context.sdks?.microsoftTeams
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                }),
                PropertyPaneToggle('enableAnimations', {
                  label: 'Enable 3D Animations',
                  onText: 'On',
                  offText: 'Off'
                }),
                PropertyPaneTextField('apiEndpoint', {
                  label: 'API Endpoint',
                  placeholder: 'https://api.australiansuper.com'
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
