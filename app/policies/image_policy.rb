class ImagePolicy < ApplicationPolicy
  class Scope < ApplicationPolicy::Scope
    def resolve
      scope.all
    end
  end

  def index?
    true
  end

  def show?
    true
  end

  def new?
    user.present?
  end

  def create?
    user.present?
  end

  def edit?
    user.present? && (record.user == user || user.admin? || user.root?)
  end

  def update?
    edit?
  end

  def destroy?
    user.present? && (record.user == user || user.admin? || user.root?)
  end
end
