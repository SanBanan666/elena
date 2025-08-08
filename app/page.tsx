'use client'

import { useState, useEffect } from 'react'
import { Phone, Mail, MapPin, Award, Home, Users, TrendingUp, Star, ChevronRight, Menu, X, MessageCircle, ExternalLink, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { OptimizedImage } from '@/components/optimized-image'
import { LazySection } from '@/components/lazy-section'

export default function RealtorWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [showProperties, setShowProperties] = useState(false)
  const [showContacts, setShowContacts] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-emerald-600">
              Елена Миронова
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-emerald-600 transition-colors">
                О себе
              </button>
              <button onClick={() => scrollToSection('properties')} className="text-gray-700 hover:text-emerald-600 transition-colors">
                Недвижимость
              </button>
              <button onClick={() => scrollToSection('certificates')} className="text-gray-700 hover:text-emerald-600 transition-colors">
                Сертификаты
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-emerald-600 transition-colors">
                Контакты
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4 pt-4">
                <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-emerald-600 transition-colors">
                  О себе
                </button>
                <button onClick={() => scrollToSection('properties')} className="text-left text-gray-700 hover:text-emerald-600 transition-colors">
                  Недвижимость
                </button>
                <button onClick={() => scrollToSection('certificates')} className="text-left text-gray-700 hover:text-emerald-600 transition-colors">
                  Сертификаты
                </button>
                <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-emerald-600 transition-colors">
                  Контакты
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-blue-50 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src="/abstract-geometric-pattern.png"
            alt=""
            width={1920}
            height={1080}
            className="w-full h-full object-cover opacity-5"
            priority={false}
            quality={60}
          />
        </div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="inline-block px-3 md:px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6">
                ✨ Профессиональный риелтор
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                Елена
                <span className="text-emerald-600 block">Миронова</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Помогу найти дом вашей мечты или выгодно продать недвижимость. 
                Индивидуальный подход и профессиональное сопровождение на всех этапах сделки.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 md:mb-12">
                <button 
                  onClick={() => setShowContacts(true)}
                  className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer z-10 relative"
                >
                  Связаться со мной
                  <ChevronRight className="ml-2" size={20} />
                </button>
                <button 
                  onClick={() => setShowProperties(true)}
                  className="inline-flex items-center justify-center border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-medium transition-all duration-300 cursor-pointer z-10 relative"
                >
                  Посмотреть объекты
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 md:gap-8 pt-6 md:pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-emerald-600 mb-1 md:mb-2">150+</div>
                  <div className="text-gray-600 text-sm md:text-base">Успешных сделок</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-emerald-600 mb-1 md:mb-2">6+</div>
                  <div className="text-gray-600 text-sm md:text-base">Лет опыта</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-emerald-600 mb-1 md:mb-2">98%</div>
                  <div className="text-gray-600 text-sm md:text-base">Довольных клиентов</div>
                </div>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="relative z-10 max-w-md mx-auto lg:max-w-none">
                <OptimizedImage
                  src="/images/elena-photo-1.png"
                  alt="Елена Миронова - профессиональный риелтор"
                  width={500}
                  height={600}
                  className="rounded-3xl shadow-2xl mx-auto w-full max-w-sm lg:max-w-none object-cover aspect-[4/5]"
                  priority={true}
                  quality={85}
                />
              </div>
              <div className="absolute -top-4 -right-4 w-48 md:w-72 h-48 md:h-72 bg-emerald-200 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 md:w-48 h-32 md:h-48 bg-blue-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">О себе</h2>
              <p className="text-xl text-gray-600 mb-8">
                Я аккредитованный специалист, работающий со всеми видами объектов — от жилых до исторических зданий. Отличаюсь высоким уровнем ответственности, вниманием к деталям и профессиональным подходом на каждом этапе сделки.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <OptimizedImage
                  src="/images/elena-photo-2.png"
                  alt="Елена Миронова в офисе"
                  width={400}
                  height={500}
                  className="rounded-2xl shadow-lg"
                  quality={80}
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Award className="text-emerald-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Сертифицированный специалист</h3>
                    <p className="text-gray-600">Постоянно повышаю квалификацию и изучаю новые тенденции рынка недвижимости</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <Users className="text-emerald-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Индивидуальный подход</h3>
                    <p className="text-gray-600">Каждый клиент уникален, поэтому я подбираю решения под ваши конкретные потребности</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-full">
                    <TrendingUp className="text-emerald-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Знание рынка</h3>
                    <p className="text-gray-600">Глубокая аналитика рынка помогает принимать правильные решения при покупке или продаже</p>
                  </div>
                </div>

                <div className="pt-6">
                  <Button 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full"
                    onClick={() => scrollToSection('contact')}
                  >
                    Получить консультацию
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <LazySection>
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Отзывы клиентов</h2>
              <p className="text-lg md:text-xl text-gray-600">
                Что говорят о моей работе довольные клиенты
              </p>
            </div>

            <div className="max-w-6xl mx-auto">
              <div className="overflow-hidden">
                <div className="flex animate-scroll space-x-6">
                  {[
                    {
                      name: "Яна К.",
                      initials: "ЯК",
                      date: "7 мая 2025",
                      rating: 5,
                      text: "Елена Миронова, самый лучший кредитный менеджер. Огромная благодарность, за помощь, поддержку и человеческое отношение. Все доступно объяснила. И наконец, я со своей семьёй живём в своём доме. Огромная благодарность и команде ДомКлик."
                    },
                    {
                      name: "Кристина А.",
                      initials: "КА",
                      date: "26 марта 2025",
                      rating: 5,
                      text: "Выражаем благодарность Мироновой Елене Андреевне за помощь по выбору квартиры в Новостройке г. Евпатория. Мы живём в г. Казань. Выслушав все пожелания, Елена с застройки делала нам видео презентации, отправляла планировки. Елена всегда была готова ответить на все интересующие вопросы, помогала с оформлением семейной ипотеки, вела все переговоры, контролировала и разъясняла мне все операции по сделке."
                    },
                    {
                      name: "Сергей Ш.",
                      initials: "СШ",
                      date: "30 ноября 2024",
                      rating: 5,
                      text: "Прекрасный специалист. Сопровождает любые сделки без проблем. Рекомендую вам обратиться именно к ней."
                    },
                    {
                      name: "Мавжуда М.",
                      initials: "ММ",
                      date: "7 августа 2025",
                      rating: 5,
                      text: "Прекрасный риелтор, знает свое дело и не зря получает свои деньги. Она вам поможет на каждом этапе оформления и принятия. Так же она прекрасный человек. Рекомендую!"
                    },
                    {
                      name: "Рита М.",
                      initials: "РМ",
                      date: "14 июля 2025",
                      rating: 5,
                      text: "Очень довольна, что обратилась в это агентство. Очень приятные люди и профессионалы в своём деле! Особенно хочу отметить Елену Миронову за быстрый выход на сделку. Больше полугода не могла продать квартиру, с учётом хорошей локации. Огромное спасибо Вам Всем!"
                    },
                    {
                      name: "Владимир К.",
                      initials: "ВК",
                      date: "12 мая 2025",
                      rating: 5,
                      text: "Елена - отличный агент по недвижимости, очень хорошо знает свой рынок. Доброжелательная. Сразу поняла мои требования по квартире и подобрала несколько достойных вариантов. Во всём помогала. В результате нашли квартиру достаточно быстро, такую, как хотел. Спасибо Елене и агентству за помощь!"
                    },
                    {
                      name: "Людмила К.",
                      initials: "ЛК",
                      date: "12 мая 2025",
                      rating: 5,
                      text: "Елена Андреевна отличный специалист! Выражаю благодарность ей за компетентность, настойчивость, за сопровождение на каждом этапе, внимательность... за качественно проделанную работу!"
                    }
                  ].map((review, index) => (
                    <div key={index} className="flex-shrink-0 w-80 md:w-96">
                      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                            <span className="text-emerald-700 font-semibold text-sm">{review.initials}</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{review.name}</h4>
                            <p className="text-sm text-gray-500">{review.date}</p>
                          </div>
                          <div className="flex">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed line-clamp-6">
                          {review.text}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {/* Дублируем отзывы для бесконечной прокрутки */}
                  {[
                    {
                      name: "Яна К.",
                      initials: "ЯК",
                      date: "7 мая 2025",
                      rating: 5,
                      text: "Елена Миронова, самый лучший кредитный менеджер. Огромная благодарность, за помощь, поддержку и человеческое отношение. Все доступно объяснила. И наконец, я со своей семьёй живём в своём доме. Огромная благодарность и команде ДомКлик."
                    },
                    {
                      name: "Кристина А.",
                      initials: "КА",
                      date: "26 марта 2025",
                      rating: 5,
                      text: "Выражаем благодарность Мироновой Елене Андреевне за помощь по выбору квартиры в Новостройке г. Евпатория. Мы живём в г. Казань. Выслушав все пожелания, Елена с застройки делала нам видео презентации, отправляла планировки."
                    },
                    {
                      name: "Сергей Ш.",
                      initials: "СШ",
                      date: "30 ноября 2024",
                      rating: 5,
                      text: "Прекрасный специалист. Сопровождает любые сделки без проблем. Рекомендую вам обратиться именно к ней."
                    }
                  ].map((review, index) => (
                    <div key={`duplicate-${index}`} className="flex-shrink-0 w-80 md:w-96">
                      <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mr-4">
                            <span className="text-emerald-700 font-semibold text-sm">{review.initials}</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{review.name}</h4>
                            <p className="text-sm text-gray-500">{review.date}</p>
                          </div>
                          <div className="flex">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed line-clamp-6">
                          {review.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <div className="inline-flex items-center space-x-2 bg-emerald-50 px-4 md:px-6 py-2 md:py-3 rounded-full">
                <Star className="text-emerald-600 fill-emerald-600" size={20} />
                <span className="text-emerald-700 font-medium text-sm md:text-base">Средний рейтинг: 5.0 из 5</span>
              </div>
            </div>
          </div>
        </section>
      </LazySection>

      {/* Properties Section */}
      <section id="properties" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Недвижимость</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Работаю с различными типами недвижимости: от современных квартир до загородных домов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
  <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col border-0">
    <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
      <OptimizedImage
        src="/images/residential-complex.png"
        alt="Современный жилой комплекс"
        width={600}
        height={450}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        quality={75}
      />
      <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium">
        Жилые комплексы
      </div>
    </div>
    <CardContent className="p-6 flex-1 flex flex-col">
      <h3 className="text-2xl font-bold text-gray-900 mb-3">Современные ЖК</h3>
      <p className="text-gray-600 mb-4 flex-1">
        Помогу выбрать квартиру в лучших жилых комплексах города с развитой инфраструктурой и современными планировками.
      </p>
      <div className="flex items-center text-emerald-600 font-medium mt-auto">
        <Home className="mr-2" size={20} />
        Квартиры от 2 до 5 комнат
      </div>
    </CardContent>
  </Card>

  <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col border-0">
    <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
      <OptimizedImage
        src="/images/modern-house.png"
        alt="Современный загородный дом"
        width={600}
        height={450}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        quality={75}
      />
      <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
        Загородная недвижимость
      </div>
    </div>
    <CardContent className="p-6 flex-1 flex flex-col">
      <h3 className="text-2xl font-bold text-gray-900 mb-3">Загородные дома</h3>
      <p className="text-gray-600 mb-4 flex-1">
        Специализируюсь на продаже и покупке загородной недвижимости: коттеджи, таунхаусы, земельные участки.
      </p>
      <div className="flex items-center text-blue-600 font-medium mt-auto">
        <MapPin className="mr-2" size={20} />
        Различные районы области
      </div>
    </CardContent>
  </Card>

  <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col border-0">
    <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
      <OptimizedImage
        src="/images/seaside-complex.png"
        alt="Приморский жилой комплекс"
        width={600}
        height={450}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        quality={75}
      />
      <div className="absolute top-4 left-4 bg-cyan-600 text-white px-3 py-1 rounded-full text-sm font-medium">
        Приморская недвижимость
      </div>
    </div>
    <CardContent className="p-6 flex-1 flex flex-col">
      <h3 className="text-2xl font-bold text-gray-900 mb-3">У моря</h3>
      <p className="text-gray-600 mb-4 flex-1">
        Эксклюзивные объекты с видом на море. Апартаменты и квартиры в престижных комплексах на первой линии.
      </p>
      <div className="flex items-center text-cyan-600 font-medium mt-auto">
        <Star className="mr-2" size={20} />
        Премиум локации
      </div>
    </CardContent>
  </Card>

  <Card className="group hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col border-0">
    <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
      <OptimizedImage
        src="/images/historic-mansion.png"
        alt="Исторические особняки"
        width={600}
        height={450}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        quality={75}
      />
      <div className="absolute top-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-medium">
        Исторические здания
      </div>
    </div>
    <CardContent className="p-6 flex-1 flex flex-col">
      <h3 className="text-2xl font-bold text-gray-900 mb-3">Особняки</h3>
      <p className="text-gray-600 mb-4 flex-1">
        Уникальные исторические здания с богатой историей. Особняки, усадьбы и памятники архитектуры с неповторимым характером.
      </p>
      <div className="flex items-center text-amber-600 font-medium mt-auto">
        <Award className="mr-2" size={20} />
        Объекты культурного наследия
      </div>
    </CardContent>
  </Card>
</div>

          <div className="text-center mt-8 md:mt-12">
            <Button 
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-medium"
              onClick={() => scrollToSection('contact')}
            >
              Обсудить ваши потребности
            </Button>
          </div>
        </div>
      </section>

      {/* Developers Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">Застройщики-партнеры</h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Работаю с ведущими застройщиками Крыма и Севастополя
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[
                { name: 'СЗ «СПУТНИК»', icon: '🚀', color: 'bg-blue-500' },
                { name: 'ГК «Развитие»', icon: '🏗️', color: 'bg-green-500' },
                { name: 'СЗ «АЛЬБИРЕО ПЛЮС»', icon: '⭐', color: 'bg-purple-500' },
                { name: 'СЗ «МОРЕ.ЦЕНТР»', icon: '🌊', color: 'bg-cyan-500' },
                { name: 'СЗ «ЯЛТА ИНВЕСТ 2012»', icon: '🏖️', color: 'bg-yellow-500' },
                { name: 'СЗ «ЗАПАДНЫЙ ПРОСПЕКТ 82»', icon: '🛣️', color: 'bg-gray-500' },
                { name: 'СЗ «СК СТАТУС ЛАЗУРНЫЙ БЕРЕГ»', icon: '🏖️', color: 'bg-teal-500' },
                { name: 'СЗ «ПРЕСТИЖСТРОЙ»', icon: '👑', color: 'bg-amber-500' },
                { name: 'КРЫМ МОРЕ ГРАД', icon: '🏰', color: 'bg-indigo-500' },
                { name: 'СЗ «МЕГАПОЛИССТРОЙ-ЮГ-1»', icon: '🏙️', color: 'bg-red-500' },
                { name: 'АК «СЕВЕН СКАЙ»', icon: '☁️', color: 'bg-sky-500' },
                { name: 'Крафт Девелопмент', icon: '🔨', color: 'bg-orange-500' },
                { name: 'СЗ «Берег Гурзуфа»', icon: '🏔️', color: 'bg-emerald-500' },
                { name: 'СЗ «ЛЕРМОНТОВСКИЙ»', icon: '📚', color: 'bg-violet-500' },
                { name: 'СЗ «ЮЖНАЯ АРКАДИЯ»', icon: '🌴', color: 'bg-lime-500' },
                { name: 'Аркада (Крым)', icon: '🎪', color: 'bg-pink-500' },
                { name: 'Строительный союз Светлый', icon: '☀️', color: 'bg-yellow-400' },
                { name: 'СТРОЙИНВЕСТАЛЬЯНС', icon: '💼', color: 'bg-slate-500' },
                { name: 'Основа (Крым)', icon: '🏛️', color: 'bg-stone-500' },
                { name: 'КОНТИНЕНТ (Крым)', icon: '🌍', color: 'bg-green-600' },
                { name: 'СЗ «Триера»', icon: '⚓', color: 'bg-blue-600' },
                { name: 'ЭДИКОН (Крым)', icon: '🏢', color: 'bg-gray-600' },
                { name: 'NONAMEGROUP', icon: '❓', color: 'bg-neutral-500' },
                { name: 'СЗ «Победа»', icon: '🏆', color: 'bg-red-600' },
                { name: 'СЗ САКИН', icon: '🌸', color: 'bg-rose-500' },
                { name: 'ДК - СКИФСКИЙ', icon: '🏺', color: 'bg-amber-600' },
                { name: 'СЗ «Прибрежный»', icon: '🏖️', color: 'bg-cyan-600' },
                { name: 'Севастопольстрой', icon: '⚓', color: 'bg-blue-700' },
                { name: 'СЗ «ОДИССЕЙ»', icon: '🚢', color: 'bg-indigo-600' }
              ].map((developer, index) => (
                <div key={index} className="group">
                  <div className="bg-white hover:bg-gray-50 p-6 rounded-xl transition-all duration-300 border border-gray-200 hover:border-emerald-300 shadow-sm hover:shadow-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`${developer.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl font-bold shadow-md`}>
                        {developer.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors text-sm leading-tight">
                          {developer.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">Официальный партнер</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-8 md:mt-12">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 px-4 md:px-6 py-2 md:py-3 rounded-full">
              <Award className="text-emerald-600" size={20} />
              <span className="text-emerald-700 font-medium text-sm md:text-base">Официальный партнер застройщиков</span>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Сертификаты и достижения</h2>
            <p className="text-xl text-gray-600">
              Постоянно развиваюсь и повышаю свою квалификацию
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0">
              <CardContent className="p-6">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <OptimizedImage
                    src="/images/certificate-1.png"
                    alt="Сертификат участника марафона Переговорщик 2021"
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    quality={70}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Марафон "Переговорщик 2021"</h3>
                <p className="text-gray-600 text-sm">
                  Сертификат участника полезного марафона по развитию навыков переговоров
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0">
              <CardContent className="p-6">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <OptimizedImage
                    src="/images/certificate-2.png"
                    alt="Сертификат агентства недвижимости"
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    quality={70}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Агентство "Квартал Метр"</h3>
                <p className="text-gray-600 text-sm">
                  Официальное удостоверение агента по недвижимости
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0">
              <CardContent className="p-6">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <OptimizedImage
                    src="/images/certificate-3.png"
                    alt="Аттестат специалиста по недвижимости"
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    quality={70}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Аттестат специалиста</h3>
                <p className="text-gray-600 text-sm">
                  Официальный аттестат "Специалист по недвижимости - агент"
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0">
              <CardContent className="p-6">
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <OptimizedImage
                    src="/images/certificate-4.png"
                    alt="Сертификат по психологии продаж"
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    quality={70}
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Психология продаж</h3>
                <p className="text-gray-600 text-sm">
                  Сертификат о прохождении тренинга "Психология продаж в недвижимости"
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-2 bg-emerald-50 px-6 py-3 rounded-full">
              <Star className="text-emerald-600" size={20} />
              <span className="text-emerald-700 font-medium">Сертифицированный специалист</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-emerald-600 to-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Свяжитесь со мной</h2>
            <p className="text-lg md:text-xl mb-12 opacity-90">
              Готова ответить на все ваши вопросы и помочь с недвижимостью
            </p>

            {/* Contact Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <a 
                href="tel:+79787282231"
                className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-green-400 transition-colors">
                    <Phone size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Телефон</h3>
                    <p className="text-white/90 font-medium">+7 (978) 728-22-31</p>
                    <p className="text-white/70 text-sm mt-1">Нажмите для звонка</p>
                  </div>
                </div>
              </a>

              <a 
                href="https://t.me/Elena_Mirinova"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-blue-400 transition-colors">
                    <MessageCircle size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Telegram</h3>
                    <p className="text-white/90 font-medium">@Elena_Mirinova</p>
                    <p className="text-white/70 text-sm mt-1">Быстрые сообщения</p>
                  </div>
                </div>
              </a>

              <a 
                href="https://agencies.domclick.ru/agent/19787314"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 hover:border-white/40 rounded-2xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl sm:col-span-2 lg:col-span-1"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center group-hover:bg-orange-400 transition-colors">
                    <ExternalLink size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">ДомКлик</h3>
                    <p className="text-white/90 font-medium">Мой профиль</p>
                    <p className="text-white/70 text-sm mt-1">Официальная страница</p>
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-12">
              <p className="text-white/80 text-sm">
                Выберите удобный способ связи. Отвечаю быстро в любое время!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400 mb-4">Елена Миронова</div>
            <p className="text-gray-400 mb-4">Профессиональный риелтор</p>
            <p className="text-sm text-gray-500">
              © 2024 Все права защищены. Сайт создан для демонстрации услуг риелтора.
            </p>
          </div>
        </div>
      </footer>
      
      {/* Properties Modal */}
      {showProperties && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Объекты недвижимости</h2>
              <button 
                onClick={() => setShowProperties(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <OptimizedImage
                    src="/images/residential-complex.png"
                    alt="Жилые комплексы"
                    width={400}
                    height={250}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">Современные ЖК</h3>
                  <p className="text-gray-600 mb-4">Квартиры в новых жилых комплексах с развитой инфраструктурой</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• От 35 до 150 м²</li>
                    <li>• Цены от 2.5 млн руб</li>
                    <li>• Готовые и строящиеся объекты</li>
                    <li>• Помощь с ипотекой</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <OptimizedImage
                    src="/images/modern-house.png"
                    alt="Загородная недвижимость"
                    width={400}
                    height={250}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">Загородные дома</h3>
                  <p className="text-gray-600 mb-4">Коттеджи, таунхаусы и земельные участки</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• От 80 до 500 м²</li>
                    <li>• Цены от 4 млн руб</li>
                    <li>• Участки от 3 соток</li>
                    <li>• Консультации по строительству</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <OptimizedImage
                    src="/images/seaside-complex.png"
                    alt="Приморская недвижимость"
                    width={400}
                    height={250}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">У моря</h3>
                  <p className="text-gray-600 mb-4">Эксклюзивные объекты с видом на море</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Первая линия от моря</li>
                    <li>• Апартаменты и пентхаусы</li>
                    <li>• Инвестиционные объекты</li>
                    <li>• VIP-сопровождение</li>
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-xl p-6">
                  <OptimizedImage
                    src="/images/historic-mansion.png"
                    alt="Исторические особняки"
                    width={400}
                    height={250}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-bold mb-2">Особняки</h3>
                  <p className="text-gray-600 mb-4">Исторические здания и памятники архитектуры</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Объекты культурного наследия</li>
                    <li>• Уникальная архитектура</li>
                    <li>• Эксклюзивные предложения</li>
                    <li>• Историческая ценность</li>
                  </ul>
                </div>
                
              </div>
              
              <div className="mt-6 text-center">
                <button 
                  onClick={() => { setShowProperties(false); setShowContacts(true); }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-full font-medium"
                >
                  Обсудить детали
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contacts Modal */}
      {showContacts && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Связаться со мной</h2>
              <button 
                onClick={() => setShowContacts(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <a 
                href="tel:+79787282231"
                className="flex items-center p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors"
              >
                <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Позвонить</h3>
                  <p className="text-green-600">+7 (978) 728-22-31</p>
                </div>
              </a>
              
              <a 
                href="https://t.me/Elena_Mirinova"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
              >
                <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Telegram</h3>
                  <p className="text-blue-600">@Elena_Mirinova</p>
                </div>
              </a>
              
              <a 
                href="https://agencies.domclick.ru/agent/19787314"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors"
              >
                <div className="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <ExternalLink size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">ДомКлик</h3>
                  <p className="text-orange-600">Мой профиль</p>
                </div>
              </a>
              
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-600 text-center">
                  Работаю ежедневно с 9:00 до 21:00<br/>
                  Отвечаю на сообщения в течение 15 минут
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
