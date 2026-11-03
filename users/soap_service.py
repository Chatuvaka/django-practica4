import logging
import zeep
from zeep.exceptions import Error as ZeepError

logger = logging.getLogger(__name__)

SOAP_WSDL_URL = 'http://webservices.oorsprong.org/websamples.countryinfo/CountryInfoService.wso?WSDL'

# Fallback en caso de que el servicio web externo no responda
FALLBACK_COUNTRIES = {
    'MX': {
        'iso_code': 'MX',
        'name': 'Mexico',
        'capital': 'Mexico City',
        'phone_code': '52',
        'currency': 'MXN',
        'flag_url': 'http://www.oorsprong.org/WebSamples.CountryInfo/Flags/Mexico.jpg',
    },
    'ES': {
        'iso_code': 'ES',
        'name': 'Spain',
        'capital': 'Madrid',
        'phone_code': '34',
        'currency': 'EUR',
        'flag_url': 'http://www.oorsprong.org/WebSamples.CountryInfo/Flags/Spain.jpg',
    },
    'US': {
        'iso_code': 'US',
        'name': 'United States',
        'capital': 'Washington',
        'phone_code': '1',
        'currency': 'USD',
        'flag_url': 'http://www.oorsprong.org/WebSamples.CountryInfo/Flags/USA.jpg',
    },
    'CO': {
        'iso_code': 'CO',
        'name': 'Colombia',
        'capital': 'Bogota',
        'phone_code': '57',
        'currency': 'COP',
        'flag_url': 'http://www.oorsprong.org/WebSamples.CountryInfo/Flags/Colombia.jpg',
    },
    'AR': {
        'iso_code': 'AR',
        'name': 'Argentina',
        'capital': 'Buenos Aires',
        'phone_code': '54',
        'currency': 'ARS',
        'flag_url': 'http://www.oorsprong.org/WebSamples.CountryInfo/Flags/Argentina.jpg',
    },
}

_client_cache = None


def get_soap_client():
    """
    Retorna una instancia inicializada de zeep.Client con caché simple.
    """
    global _client_cache
    if _client_cache is None:
        try:
            _client_cache = zeep.Client(SOAP_WSDL_URL)
        except Exception as e:
            logger.warning(f"Error conectando al WSDL SOAP {SOAP_WSDL_URL}: {e}")
            return None
    return _client_cache


def get_country_info_soap(country_code: str) -> dict:
    """
    Consulta información detallada de un país mediante el servicio web SOAP CountryInfoService.
    """
    code = (country_code or 'MX').strip().upper()
    client = get_soap_client()

    if client:
        try:
            res = client.service.FullCountryInfo(code)
            if res and hasattr(res, 'sISOCode') and res.sISOCode:
                return {
                    'iso_code': str(res.sISOCode),
                    'name': str(res.sName),
                    'capital': str(res.sCapitalCity),
                    'phone_code': str(res.sPhoneCode),
                    'currency': str(res.sCurrencyISOCode),
                    'flag_url': str(getattr(res, 'sCountryFlag', '')),
                    'source': 'SOAP CountryInfoService (Live)',
                }
        except (ZeepError, Exception) as e:
            logger.error(f"Error al invocar FullCountryInfo en SOAP para {code}: {e}")

    # Fallback seguro para garantizar que el backend no falle
    fallback = FALLBACK_COUNTRIES.get(code)
    if fallback:
        return {
            **fallback,
            'source': 'SOAP Fallback (Cache/Respaldo)',
        }

    return {
        'iso_code': code,
        'name': f'País ({code})',
        'capital': 'Desconocida',
        'phone_code': '0',
        'currency': 'USD',
        'flag_url': '',
        'source': 'Fallback Genérico',
    }


def get_popular_countries_soap() -> list:
    """
    Retorna un listado de países populares consultados por SOAP.
    """
    countries = []
    for code in ['MX', 'ES', 'US', 'CO', 'AR']:
        countries.append(get_country_info_soap(code))
    return countries

