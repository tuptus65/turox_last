class MoriaGateService
  TORUN_LATITUDE = 53.0138
  TORUN_LONGITUDE = 18.5984

  def initialize
    @time = Time.now.utc
    @day_of_year = @time.yday
    # Godzina w formacie dziesiętnym (UTC)
    @hour_utc = @time.hour + @time.min / 60.0 + @time.sec / 3600.0
  end

  def gate_data
    {
      is_night: is_night?,
      gate_visible: gate_visible?,
      illumination: moon_illumination
    }
  end

  private

  def gate_visible?
    is_night? && moon_above_horizon?
  end

  def is_night?
    current_time = Time.now
    current_time < sunrise_time || current_time > sunset_time
  end

  def sunrise_time
    @sunrise_time ||= calculate_sunrise
  end

  def sunset_time
    @sunset_time ||= calculate_sunset
  end

  def calculate_sunrise
    date = Date.today
    # Obliczanie godziny wschodu słońca
    solar_declination = calculate_solar_declination(date)
    hour_angle = calculate_hour_angle_for_sunrise(solar_declination)
    sunrise_utc = 12 - hour_angle / 15 - calculate_equation_of_time(date) / 60
    convert_utc_to_local_time(sunrise_utc, date)
  end

  def calculate_sunset
    date = Date.today
    # Obliczanie godziny zachodu słońca
    solar_declination = calculate_solar_declination(date)
    hour_angle = calculate_hour_angle_for_sunset(solar_declination)
    sunset_utc = 12 + hour_angle / 15 - calculate_equation_of_time(date) / 60
    convert_utc_to_local_time(sunset_utc, date)
  end

  def calculate_solar_declination(date)
    # Deklinacja słoneczna w radianach
    day_angle = 2 * Math::PI * (date.yday - 1) / 365.2422
    declination = 0.006918 - 0.399912 * Math.cos(day_angle) +
                 0.070257 * Math.sin(day_angle) - 0.006758 * Math.cos(2 * day_angle) +
                 0.000907 * Math.sin(2 * day_angle) - 0.002697 * Math.cos(3 * day_angle) +
                 0.00148 * Math.sin(3 * day_angle)
    declination
  end

  def calculate_equation_of_time(date)
    # Równanie czasu w minutach
    day_angle = 2 * Math::PI * (date.yday - 1) / 365.2422
    eot = 229.18 * (0.000075 + 0.001868 * Math.cos(day_angle) -
                    0.032077 * Math.sin(day_angle) - 0.014615 * Math.cos(2 * day_angle) -
                    0.040849 * Math.sin(2 * day_angle))
    eot
  end

  def calculate_hour_angle_for_sunrise(declination)
    # Kąt godzinowy dla wschodu słońca
    lat_rad = TORUN_LATITUDE * Math::PI / 180
    cos_hour_angle = (-Math.sin(0.8333 * Math::PI / 180) - Math.sin(lat_rad) * Math.sin(declination)) /
                     (Math.cos(lat_rad) * Math.cos(declination))
    # Ograniczenie wartości do zakresu [-1, 1]
    cos_hour_angle = [ [ -1, cos_hour_angle ].max, 1 ].min
    Math.acos(cos_hour_angle) * 180 / Math::PI
  end

  def calculate_hour_angle_for_sunset(declination)
    # Kąt godzinowy dla zachodu słońca (ta sama wartość co dla wschodu)
    calculate_hour_angle_for_sunrise(declination)
  end

  def convert_utc_to_local_time(hours_utc, date)
    # Konwersja godziny UTC na czas lokalny
    # Dla długości wschodniej odejmujemy, dla zachodniej dodajemy
    local_hours = hours_utc - TORUN_LONGITUDE / 15
    # Normalizacja do zakresu 0-24
    local_hours = local_hours % 24
    hours = local_hours.floor
    minutes = ((local_hours - hours) * 60).round
    Time.local(date.year, date.month, date.day, hours, minutes)
  end

  def moon_above_horizon?
    current_time = Time.now
    moonrise = moonrise_time
    moonset = moonset_time

    if moonrise && moonset
      if moonrise < moonset
        # Księżyc wzesłano i zaszło tego samego dnia
        current_time >= moonrise && current_time <= moonset
      else
        # Księżyc wzesłano poprzedniego dnia i zaszło dzisiaj
        current_time >= moonrise || current_time <= moonset
      end
    else
      false
    end
  end

  def moonrise_time
    @moonrise_time ||= calculate_moonrise
  end

  def moonset_time
    @moonset_time ||= calculate_moonset
  end

  def calculate_moonrise
    date = Date.today
    # Obliczanie godziny wschodu księżyca
    moon_declination = calculate_moon_declination(date)
    hour_angle = calculate_hour_angle_for_moonrise(moon_declination)
    moonrise_utc = calculate_moon_transit_time(date, -hour_angle / 15)
    convert_utc_to_local_time(moonrise_utc, date)
  end

  def calculate_moonset
    date = Date.today
    # Obliczanie godziny zachodu księżyca
    moon_declination = calculate_moon_declination(date)
    hour_angle = calculate_hour_angle_for_moonset(moon_declination)
    moonset_utc = calculate_moon_transit_time(date, hour_angle / 15)
    convert_utc_to_local_time(moonset_utc, date)
  end

  def calculate_moon_declination(date)
    # Deklinacja księżyca w radianach
    julian_date = calculate_julian_date(date)
    days_since_new_moon = (julian_date - 2451549.5) % 29.53058867

    # Średnia długość ekliptyczna księżyca
    mean_longitude = 279.69668 + 0.9856473 * (julian_date - 2451545.0)
    mean_longitude = mean_longitude % 360

    # Średnia anomalia księżyca
    mean_anomaly = 358.47583 + 0.9856003 * (julian_date - 2451545.0)
    mean_anomaly = mean_anomaly % 360

    # Długość księżyca
    moon_longitude = mean_longitude + 1.915 * Math.sin(mean_anomaly * Math::PI / 180) +
                     0.020 * Math.sin(2 * mean_anomaly * Math::PI / 180)

    # Pochylenie ekliptyki
    obliquity = 23.43929 * Math::PI / 180

    # Deklinacja księżyca
    moon_longitude_rad = moon_longitude * Math::PI / 180
    declination = Math.asin(Math.sin(obliquity) * Math.sin(moon_longitude_rad))
    declination
  end

  def calculate_julian_date(date)
    # Konwersja daty na datę julijską
    a = (14 - date.month) / 12
    y = date.year + 4800 - a
    m = date.month + 12 * a - 3

    julian_date = date.day + (153 * m + 2) / 5 + 365 * y + y / 4 - y / 100 + y / 400 - 32045
    julian_date + 0.5
  end

  def calculate_moon_transit_time(date, hour_angle_offset)
    # Czas tranzytu księżyca (górowania)
    julian_date = calculate_julian_date(date)
    days_since_new_moon = (julian_date - 2451549.5) % 29.53058867

    # Przybliżony czas tranzytu
    transit_hours = 12 + days_since_new_moon * 0.5 + hour_angle_offset
    transit_hours % 24
  end

  def calculate_hour_angle_for_moonrise(declination)
    # Kąt godzinowy dla wschodu księżyca
    lat_rad = TORUN_LATITUDE * Math::PI / 180
    cos_hour_angle = (-Math.sin(0.5667 * Math::PI / 180) - Math.sin(lat_rad) * Math.sin(declination)) /
                     (Math.cos(lat_rad) * Math.cos(declination))
    # Ograniczenie wartości do zakresu [-1, 1]
    cos_hour_angle = [ [ -1, cos_hour_angle ].max, 1 ].min
    Math.acos(cos_hour_angle) * 180 / Math::PI
  end

  def calculate_hour_angle_for_moonset(declination)
    # Kąt godzinowy dla zachodu księżyca (ta sama wartość co dla wschodu)
    calculate_hour_angle_for_moonrise(declination)
  end

  def moon_illumination
    @moon_illumination ||= calculate_moon_illumination
  end

  def calculate_moon_illumination
    date = Date.today
    julian_date = calculate_julian_date(date)

    # Liczba dni od nowiu księżyca
    days_since_new = (julian_date - 2451549.5) % 29.53058867

    # Faza księżyca (0-1, gdzie 0 to now, 0.5 to pełnia)
    phase = days_since_new / 29.53058867

    # Oświetlenie księżyca (przybliżone)
    illumination = (1 - Math.cos(2 * Math::PI * phase)) / 2

    # Zaokrąglenie do 2 miejsc po przecinku
    illumination.round(2)
  end
end
