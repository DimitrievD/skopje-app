import { VenuesRepository, VenueWithLocation } from './venues.repository';
import { VenuesMapper } from './venues.mapper';
import { CreateVenueInput, UpdateVenueInput, VenueQueryInput, VenueResponseDto, VenueWithRelationsDto } from './venues.dto';
import { Prisma } from '@prisma/client';

export class VenueService {
  private venuesRepository: VenuesRepository;

  constructor() {
    this.venuesRepository = new VenuesRepository();
  }

  /**
   * Get all venues with optional filtering
   */
  async getAllVenues(query: VenueQueryInput): Promise<VenueResponseDto[]> {
    const where: Prisma.VenueWhereInput = {};
    
    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }
    
    if (query.ownerId) {
      where.ownerId = query.ownerId;
    }
    
    if (query.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    const venues = await this.venuesRepository.findAll(where);
    return VenuesMapper.toResponseDtoList(venues);
  }

  /**
   * Get venue by ID with full details
   */
  async getVenueById(id: number): Promise<VenueWithRelationsDto | null> {
    const venue = await this.venuesRepository.findById(id);
    
    if (!venue) {
      return null;
    }

    return VenuesMapper.toDetailedResponseDto(venue);
  }

  /**
   * Create a new venue
   */
  async createVenue(data: CreateVenueInput, ownerId: number): Promise<VenueResponseDto> {
    const venueData: Prisma.VenueCreateInput = {
      name: data.name,
      description: data.description,
      phone: data.phone,
      email: data.email,
      websiteUrl: data.websiteUrl,
      mainImageUrl: data.mainImageUrl,
      openingHours: data.openingHours,
      owner: {
        connect: { id: ownerId }
      },
      location: {
        connect: { id: data.locationId }
      },
      category: {
        connect: { id: data.categoryId }
      }
    };

    const venue = await this.venuesRepository.create(venueData);
    return VenuesMapper.toResponseDto(venue);
  }

  /**
   * Update venue by ID
   */
  async updateVenue(id: number, data: UpdateVenueInput, ownerId?: number): Promise<VenueResponseDto> {
    // Check if venue exists and user has permission (if ownerId provided)
    const existingVenue = await this.venuesRepository.findSimpleById(id);
    
    if (!existingVenue) {
      throw new Error('Venue not found');
    }

    if (ownerId && existingVenue.ownerId !== ownerId) {
      throw new Error('Unauthorized to update this venue');
    }

    const updateData: Prisma.VenueUpdateInput = {};
    
    if (data.name !== undefined) updateData.name = data.name;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.phone !== undefined) updateData.phone = data.phone;
    if (data.email !== undefined) updateData.email = data.email;
    if (data.websiteUrl !== undefined) updateData.websiteUrl = data.websiteUrl;
    if (data.mainImageUrl !== undefined) updateData.mainImageUrl = data.mainImageUrl;
    if (data.openingHours !== undefined) updateData.openingHours = data.openingHours;
    if (data.isActive !== undefined) updateData.isActive = data.isActive;
    
    if (data.categoryId !== undefined) {
      updateData.category = { connect: { id: data.categoryId } };
    }
    
    if (data.locationId !== undefined) {
      updateData.location = { connect: { id: data.locationId } };
    }

    const venue = await this.venuesRepository.update(id, updateData);
    return VenuesMapper.toResponseDto(venue);
  }

  /**
   * Soft delete venue by ID
   */
  async deleteVenue(id: number, ownerId?: number): Promise<VenueResponseDto> {
    // Check if venue exists and user has permission (if ownerId provided)
    const existingVenue = await this.venuesRepository.findSimpleById(id);
    
    if (!existingVenue) {
      throw new Error('Venue not found');
    }

    if (ownerId && existingVenue.ownerId !== ownerId) {
      throw new Error('Unauthorized to delete this venue');
    }

    const venue = await this.venuesRepository.softDelete(id);
    return VenuesMapper.toResponseDto(venue);
  }

  /**
   * Get venues by owner ID
   */
  async getVenuesByOwner(ownerId: number): Promise<VenueResponseDto[]> {
    const venues = await this.venuesRepository.findByOwnerId(ownerId);
    return VenuesMapper.toResponseDtoList(venues);
  }

  /**
   * Get venues by category
   */
  async getVenuesByCategory(categoryId: number): Promise<VenueResponseDto[]> {
    const venues = await this.venuesRepository.findByCategory(categoryId);
    return VenuesMapper.toResponseDtoList(venues);
  }

  /**
   * Get venue statistics
   */
  async getVenueStats(): Promise<{ total: number; active: number; inactive: number }> {
    const total = await this.venuesRepository.count();
    const active = await this.venuesRepository.count({ isActive: true });
    const inactive = await this.venuesRepository.count({ isActive: false });
    
    return { total, active, inactive };
  }
}
