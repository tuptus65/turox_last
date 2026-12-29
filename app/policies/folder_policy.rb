class FolderPolicy < ApplicationPolicy
  # NOTE: Up to Pundit v2.3.1, the inheritance was declared as
  # `Scope < Scope` rather than `Scope < ApplicationPolicy::Scope`.
  # In most cases the behavior will be identical, but if updating existing
  # code, beware of possible changes to the ancestors:
  # https://gist.github.com/Burgestrand/4b4bc22f31c8a95c425fc0e30d7ef1f5

  class Scope < ApplicationPolicy::Scope
    def resolve
      if user.present?
        scope.all
      else
        scope.where(is_public: true)
      end
    end
  end

  def index?
    user.present?
  end

  def show?
    user.present?
  end

  def new?
    special_users
  end

  def create?
    special_users
  end

  def edit?
    special_users
  end

  def update?
    special_users
  end

  def destroy?
    special_users
  end

  private

  def special_users
    user&.root? || user&.admin?
  end
end
