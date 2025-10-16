import React, { useEffect, useMemo, useRef } from 'react'
import {
  Box,
  Flex,
  Stack,
  HStack,
  VStack,
  Heading,
  Text,
  Button,
  IconButton,
  Link as ChakraLink,
  Badge,
  SimpleGrid,
  Container,
  Divider,
  Avatar,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  useToast,
  useColorModeValue,
  chakra,
  VisuallyHidden,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { AtSignIcon, EmailIcon, PhoneIcon, ArrowForwardIcon, ExternalLinkIcon } from '@chakra-ui/icons'
import useEmblaCarousel from 'embla-carousel-react'

const MotionBox = motion(Box)
const MotionFlex = motion(Flex)

const navItems = [
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Innovation Hub', href: '#roadmap' },
  { label: 'Contact Us', href: '#contact' },
]

export default function LandingPage() {
  const bg = useColorModeValue('gray.50', 'gray.900')
  const cardBg = useColorModeValue('white', 'gray.800')
  const fg = useColorModeValue('gray.700', 'gray.200')

  return (
    <Box bg={bg} color={fg} minH="100vh">
      <Navbar />
      <Hero />

      <Container maxW="7xl" id="about" py={{ base: 12, md: 20 }}>
        <Stack spacing={8} align="center" textAlign="center">
          <Heading size="lg">At FABC LABS</Heading>
          <Text maxW="4xl" fontSize={{ base: 'md', md: 'lg' }}>
            Our vision is to empower entrepreneurs through innovative products and go-to-market
            strategies crafted by subject matter experts. We’re committed to driving the next
            generation of deep-tech solutions that transform industries and shape the future.
          </Text>
          <Stats />
        </Stack>
      </Container>

      <Container maxW="7xl" py={{ base: 12, md: 20 }}>
        <ToolsTech />
      </Container>

      <Box id="products" py={{ base: 12, md: 20 }}>
        <Container maxW="7xl">
          <Stack spacing={10} align="center" textAlign="center">
            <Heading size="lg">Tailored Products</Heading>
            <Text maxW="3xl">
              Our specialized products are designed to solve key challenges and meet diverse market
              needs
            </Text>
            <ProductsCarousel bg={cardBg} />
          </Stack>
        </Container>
      </Box>

      <Box id="services" py={{ base: 12, md: 20 }} bg={useColorModeValue('white', 'gray.800')}>
        <Container maxW="7xl">
          <MarketingServices />
        </Container>
      </Box>

      <Container id="roadmap" maxW="7xl" py={{ base: 12, md: 20 }}>
        <Roadmap />
      </Container>

      <Box py={{ base: 12, md: 20 }} bgGradient={useColorModeValue('linear(to-r, gray.50, white)', 'linear(to-r, gray.900, gray.800)')}>
        <Container maxW="7xl">
          <BlogsCarousel />
        </Container>
      </Box>

      <CTA />

      <Box id="contact" py={{ base: 12, md: 20 }}>
        <Container maxW="6xl">
          <ContactSection />
        </Container>
      </Box>

      <Leadership />

      <Footer />
    </Box>
  )
}

function Navbar() {
  const bg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')
  return (
    <Box as="header" position="sticky" top={0} zIndex={100} bg={bg} borderBottomWidth="1px" borderColor={border}>
      <Container maxW="7xl">
        <HStack py={4} spacing={6}>
          <HStack>
            <Box w={3} h={3} bgGradient="linear(to-r, teal.400, blue.400)" borderRadius="full" />
            <Heading size="md">FABC LABS</Heading>
          </HStack>
          <Flex flex={1} justify="center" display={{ base: 'none', md: 'flex' }}>
            <HStack spacing={6}>
              {navItems.map((item) => (
                <ChakraLink key={item.href} href={item.href} color="gray.600" _hover={{ color: 'teal.600' }}>
                  {item.label}
                </ChakraLink>
              ))}
            </HStack>
          </Flex>
          <HStack spacing={3}>
            <Button as="a" href="#contact" colorScheme="teal" rightIcon={<ArrowForwardIcon />}>Get in touch</Button>
          </HStack>
        </HStack>
      </Container>
    </Box>
  )
}

function Hero() {
  const gradient = useColorModeValue(
    'radial(600px 200px at 10% 0%, rgba(56, 178, 172, 0.12) 0%, transparent 40%), radial(800px 300px at 90% 10%, rgba(66, 153, 225, 0.12) 0%, transparent 50%)',
    'radial(600px 200px at 10% 0%, rgba(56, 178, 172, 0.12) 0%, transparent 40%), radial(800px 300px at 90% 10%, rgba(66, 153, 225, 0.12) 0%, transparent 50%)'
  )
  return (
    <Box as="section" position="relative" overflow="hidden" bgImage={gradient}>
      <Container maxW="7xl" py={{ base: 16, md: 28 }}>
        <MotionFlex
          direction="column"
          align="center"
          textAlign="center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge colorScheme="teal" mb={3} fontSize="0.8rem">Let’s Innovate Together</Badge>
          <Heading size="2xl" lineHeight={1.15}>
            Empower your assets with digital freedom
          </Heading>
          <Text mt={4} maxW="3xl" fontSize={{ base: 'md', md: 'lg' }} color="gray.600">
            Transform, tokenize, and lead the future with FABC LABS.
          </Text>
          <HStack mt={8} spacing={4}>
            <Button colorScheme="teal" size="lg" rightIcon={<ArrowForwardIcon />}>Build Your Product</Button>
            <Button size="lg" variant="outline" as="a" href="#products">Explore Products</Button>
          </HStack>
        </MotionFlex>
      </Container>
    </Box>
  )
}

function Stats() {
  const items = [
    { value: '5', label: 'Product IPs' },
    { value: '20,000+', label: 'Skilled Professionals' },
    { value: '15+', label: 'Clients served' },
    { value: '7+', label: 'International Markets Covered' },
  ]
  return (
    <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6} w="full">
      {items.map((item) => (
        <MotionBox
          key={item.label}
          p={6}
          bg={useColorModeValue('white', 'gray.800')}
          borderWidth="1px"
          borderRadius="xl"
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        >
          <Heading size="xl" color="teal.600">{item.value}</Heading>
          <Text mt={2} color="gray.600">{item.label}</Text>
        </MotionBox>
      ))}
    </SimpleGrid>
  )
}

function ToolsTech() {
  const tools = [
    'React.js',
    'AWS',
    'Tailwind.css',
    'Postman',
    'Node.js',
    'Hardhat',
  ]
  return (
    <Stack spacing={6} align="center" textAlign="center">
      <Heading size="lg">Tools & Tech Stack</Heading>
      <HStack spacing={3} flexWrap="wrap" justify="center">
        {tools.map((t) => (
          <Badge key={t} variant="subtle" colorScheme="teal" px={3} py={2} borderRadius="full">
            {t}
          </Badge>
        ))}
      </HStack>
    </Stack>
  )
}

function ProductsCarousel({ bg }) {
  const products = useMemo(() => ([
    { title: 'White-label Solutions', desc: 'Ready-to-deploy solutions to help businesses scale rapidly and efficiently.' },
    { title: 'Wallet Connectivity' },
    { title: 'Crypto Payment Gateways' },
    { title: 'Air Drop BOT' },
    { title: 'Trading BOT' },
    { title: 'NFT Marketplaces' },
    { title: 'Smart Contract Development' },
    { title: 'Telegram Application' },
    { title: 'Multi Level Marketing Platform' },
  ]), [])

  return (
    <Carousel
      items={products.map((p) => (
        <Card key={p.title} title={p.title} description={p.desc} />
      ))}
      bg={bg}
    />
  )
}

function Card({ title, description }) {
  return (
    <Box
      h="100%"
      p={6}
      borderWidth="1px"
      borderRadius="xl"
      bg={useColorModeValue('white', 'gray.800')}
      textAlign="left"
    >
      <Heading size="md" color="teal.600">{title}</Heading>
      {description && (
        <Text mt={3} color="gray.600">{description}</Text>
      )}
    </Box>
  )
}

function MarketingServices() {
  const services = [
    { title: 'NFT & Token Campaign Management', desc: 'Strategize, launch, and promote NFT and token projects for maximum visibility and success.' },
    { title: 'Community Building & Engagement', desc: 'Develop active, loyal Web3 communities that drive long-term engagement.' },
    { title: 'Influencer Marketing for Web3', desc: 'Collaborate with Web3 influencers to boost authentic brand visibility.' },
    { title: 'Content Creation & Distribution', desc: 'Create and distribute engaging content tailored to the Web3 audience.' },
    { title: 'Virtual Event Marketing', desc: 'Promote immersive virtual events to engage and showcase your brand.' },
    { title: 'SEO & Data-Driven Strategies', desc: 'Enhance online visibility with advanced SEO and data-driven approaches in Web3.' },
  ]

  return (
    <Stack spacing={10}>
      <Stack spacing={3} textAlign="center" align="center">
        <Heading size="lg">Web 3.0 Digital Marketing Services</Heading>
        <Text maxW="3xl" color="gray.600">
          Our advanced Web 3.0 marketing solutions help businesses amplify their digital presence and engage audiences effectively
        </Text>
      </Stack>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        {services.map((s) => (
          <Box key={s.title} p={6} borderWidth="1px" borderRadius="xl" bg={useColorModeValue('white', 'gray.800')}>
            <Heading size="sm" color="teal.600">{s.title}</Heading>
            <Text mt={2} color="gray.600">{s.desc}</Text>
          </Box>
        ))}
      </SimpleGrid>
    </Stack>
  )
}

function Roadmap() {
  const phases = [
    {
      quarter: 'Q1 2025: Research & Optimization',
      items: [
        'DAB: Focus on optimizing AI algorithms and enhancing bot performance based on user feedback.',
        'RWT: Expand partnerships for tokenizing new asset classes.',
        'SMP: Research entry into new industries for skill trading expansion',
        'ORD: Continue exploring AI-driven healthcare analytics powered by blockchain for personalized health solutions.',
      ],
    },
    {
      quarter: 'Q2 2025: Launch & Expansion',
      items: [
        'TTC: Complete beta testing with early adopters and address final improvements before launch.',
        'DAB: Introduce advanced automation features for decentralized workflows',
      ],
    },
    {
      quarter: 'Q3 2025: Scaling & Partnerships',
      items: [
        'TTC: Launch industry-specific offerings in healthcare, supply chain & legal rights',
        'SMP: Strengthen partnerships with educational institutions and corporates.',
        'ORD: Explore new opportunities in quantum, metaverse and decentralized cloud services for future tech advancements.',
      ],
    },
    {
      quarter: 'Q4 2025: Future-Ready Innovations',
      items: [
        'RWT: Introduce advanced asset management features for token holders.',
        'SMP: Expand to international markets and introduce new use cases.',
        'TTC: Explore IoT and AI integrations for predictive supply chain solutions',
      ],
    },
  ]

  return (
    <Stack spacing={10}>
      <Stack spacing={3} textAlign="center" align="center">
        <Heading size="lg">Road Map</Heading>
      </Stack>
      <VStack spacing={6} align="stretch">
        {phases.map((p) => (
          <Box key={p.quarter} p={6} borderWidth="1px" borderRadius="xl" bg={useColorModeValue('white', 'gray.800')}>
            <Heading size="md" color="teal.600">{p.quarter}</Heading>
            <VStack align="stretch" spacing={3} mt={4}>
              {p.items.map((it, idx) => (
                <HStack key={idx} align="start" spacing={3}>
                  <Box w={2} h={2} bg="teal.500" borderRadius="full" mt={2} />
                  <Text color="gray.700">{it}</Text>
                </HStack>
              ))}
            </VStack>
          </Box>
        ))}
      </VStack>
    </Stack>
  )
}

function BlogsCarousel() {
  const posts = [
    'From Concept to Execution: Developing a Successful AI-Driven Flash Loan Platform.',
    'From Struggle to Success: How D5ART Solves Freshers’ Placement Challenges with NFT CVs.',
    'Decoding You: What Secrets Does Your DNA Hold?',
    'The Winning Goal: Blockchain and NFTs Revolutionizing Soccer Talent Management.',
    'Recruitment 3.0 Evolution: A Journey from Tradition to Tokenization.',
    'Beans to Bucks: Maximizing Returns with Coffee Tracking and Tracing Platform.',
  ]

  return (
    <Stack spacing={6}>
      <Stack spacing={3} textAlign="center" align="center">
        <Heading size="lg">Blogs</Heading>
        <Text color="gray.600">Insights and stories from our team</Text>
      </Stack>
      <Carousel
        items={posts.map((title, idx) => (
          <Box key={idx} p={6} borderWidth="1px" borderRadius="xl" bg={useColorModeValue('white', 'gray.800')} h="100%">
            <Heading size="sm" mb={3}>{title}</Heading>
            <ChakraLink color="teal.600" href="#" display="inline-flex" alignItems="center">
              Click here <ExternalLinkIcon ml={2} />
            </ChakraLink>
          </Box>
        ))}
      />
    </Stack>
  )
}

function CTA() {
  const bg = useColorModeValue('white', 'gray.800')
  return (
    <Box py={{ base: 12, md: 20 }} bg={bg}>
      <Container maxW="7xl">
        <Flex direction={{ base: 'column', md: 'row' }} align={{ base: 'stretch', md: 'center' }} gap={8}>
          <Box flex={1}>
            <Heading size="lg">Empowering Innovation & Global Growth</Heading>
            <Text mt={3} color="gray.600">
              FABC Labs bridges the gap between ideas and market success, offering tokenization, incubation, and launch support for innovators
            </Text>
          </Box>
          <Stack spacing={4} direction={{ base: 'column', md: 'row' }}>
            <Button colorScheme="teal" rightIcon={<ArrowForwardIcon />}>Get started for free</Button>
            <HStack spacing={2}>
              <Badge colorScheme="teal" variant="subtle">Innovators</Badge>
              <Badge colorScheme="purple" variant="subtle">Investors</Badge>
              <Badge colorScheme="blue" variant="subtle">Enterprises</Badge>
            </HStack>
          </Stack>
        </Flex>
      </Container>
    </Box>
  )
}

function ContactSection() {
  const toast = useToast()
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = Object.fromEntries(data.entries())
    console.log('CONTACT_FORM_SUBMIT', payload)
    toast({ title: 'Message sent', description: 'We will get back to you shortly.', status: 'success' })
    e.currentTarget.reset()
  }

  return (
    <Stack spacing={10}>
      <Stack spacing={3} textAlign="center" align="center">
        <Heading size="lg">Reach Out, We Got You</Heading>
        <Text color="gray.600">We'd love to hear from you. Let's discuss how we can help you achieve your goals.</Text>
      </Stack>
      <Flex gap={10} direction={{ base: 'column', md: 'row' }}>
        <Box flex={1} p={6} borderWidth="1px" borderRadius="xl" bg={useColorModeValue('white', 'gray.800')}>
          <chakra.form onSubmit={handleSubmit}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              <FormControl isRequired>
                <FormLabel>Name</FormLabel>
                <Input name="name" placeholder="Your name" />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <Input name="email" type="email" placeholder="you@example.com" />
              </FormControl>
            </SimpleGrid>
            <FormControl mt={4}>
              <FormLabel>Subject</FormLabel>
              <Input name="subject" placeholder="How can we help?" />
            </FormControl>
            <FormControl mt={4} isRequired>
              <FormLabel>Message</FormLabel>
              <Textarea name="message" rows={5} placeholder="Tell us about your project" />
            </FormControl>
            <Button mt={6} type="submit" colorScheme="teal">Submit</Button>
          </chakra.form>
        </Box>
        <VStack flex={1} spacing={4} align="stretch">
          <InfoCard icon={<PhoneIcon />} title="+971 54 789 4736 , +91 95662 99429" />
          <InfoCard icon={<EmailIcon />} title="support@fabclabs.com" />
          <InfoCard
            icon={<AtSignIcon />}
            title="Plot 301-5, 32D Street Al Fattan Downtown, Al Satwa, Dubai, UAE PO Box No: 142507"
          />
        </VStack>
      </Flex>
    </Stack>
  )
}

function InfoCard({ icon, title }) {
  return (
    <HStack p={5} borderWidth="1px" borderRadius="xl" bg={useColorModeValue('white', 'gray.800')} spacing={4}>
      <VisuallyHidden>contact-info</VisuallyHidden>
      <IconButton aria-label="info" icon={icon} isRound variant="ghost" colorScheme="teal" />
      <Text color="gray.700">{title}</Text>
    </HStack>
  )
}

function Leadership() {
  const leaders = [
    { name: 'Sakthi Visakan Rajaguru', role: 'Chief Executive Officer' },
    { name: 'Annamalai Palaniappan', role: 'Chief Operating Officer' },
    { name: 'Anup Kumar', role: 'Chief Technology Officer' },
  ]
  return (
    <Box py={{ base: 12, md: 20 }}>
      <Container maxW="7xl">
        <Stack spacing={3} textAlign="center" align="center" mb={8}>
          <Heading size="lg">Say Hello to the Visionaries</Heading>
          <Text maxW="3xl" color="gray.600">
            Our leadership team is a blend of bold thinkers and strategic doers, leading with innovation and expertise.
            With a passion for emerging tech like blockchain, AI, and decentralized systems, they drive us to break new ground every day.
          </Text>
        </Stack>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          {leaders.map((l) => (
            <VStack key={l.name} p={6} borderWidth="1px" borderRadius="xl" bg={useColorModeValue('white', 'gray.800')}>
              <Avatar name={l.name} size="xl" />
              <Heading size="sm">{l.name}</Heading>
              <Text color="gray.600">{l.role}</Text>
            </VStack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

function Footer() {
  const border = useColorModeValue('gray.200', 'gray.700')
  return (
    <Box as="footer" borderTopWidth="1px" borderColor={border} bg={useColorModeValue('white', 'gray.800')}>
      <Container maxW="7xl" py={10}>
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={8}>
          <Stack>
            <Heading size="md">FABC LABS</Heading>
            <Text color="gray.600">Empowering innovation for a decentralized future.</Text>
          </Stack>
          <Stack>
            <Heading size="sm">Our Services</Heading>
            <LinkItem>About Us</LinkItem>
            <LinkItem>Products</LinkItem>
            <LinkItem>Services</LinkItem>
            <LinkItem>Innovation Hub</LinkItem>
          </Stack>
          <Stack>
            <Heading size="sm">Quick Links</Heading>
            <LinkItem>Blog</LinkItem>
            <LinkItem>Get In Touch</LinkItem>
          </Stack>
          <Stack>
            <Heading size="sm">Contact Us</Heading>
            <Text>support@fabclabs.com</Text>
          </Stack>
        </SimpleGrid>
        <Divider my={8} />
        <Text fontSize="sm" color="gray.500">© {new Date().getFullYear()} FABC LABS. All rights reserved.</Text>
      </Container>
    </Box>
  )
}

function LinkItem({ children, href = '#' }) {
  return (
    <ChakraLink href={href} color="gray.600" _hover={{ color: 'teal.600' }}>{children}</ChakraLink>
  )
}

function Carousel({ items, bg }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' })
  const timerRef = useRef(null)

  useEffect(() => {
    if (!emblaApi) return
    timerRef.current = setInterval(() => {
      if (!emblaApi) return
      emblaApi.scrollNext()
    }, 4000)
    return () => clearInterval(timerRef.current)
  }, [emblaApi])

  return (
    <Box position="relative">
      <Box ref={emblaRef} overflow="hidden">
        <HStack spacing={0} align="stretch" className="embla__container">
          {items.map((node, idx) => (
            <Box key={idx} minW={{ base: '85%', md: '33.333%' }} px={3} className="embla__slide">
              <Box h="100%">{node}</Box>
            </Box>
          ))}
        </HStack>
      </Box>
      <HStack justify="center" mt={4} spacing={2}>
        <Dot />
        <Dot />
        <Dot />
      </HStack>
    </Box>
  )
}

function Dot() {
  return <Box w={2} h={2} bg="gray.300" borderRadius="full" />
}
